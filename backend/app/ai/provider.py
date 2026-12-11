import asyncio
import httpx
import json
import logging
import time
from abc import ABC, abstractmethod
from typing import List, Dict, Any, Optional, Tuple, AsyncGenerator
from app.core.config import settings
from app.ai.tools import TERRA_TOOL_DECLARATIONS, execute_terra_tool

logger = logging.getLogger(__name__)


class ProviderCallError(Exception):
    def __init__(self, category: str, message: str):
        super().__init__(message)
        self.category = category


def _categorize_http_error(status_code: int) -> str:
    if status_code == 429:
        return "rate_limit"
    if status_code in (401, 403):
        return "auth_error"
    if status_code >= 500:
        return "provider_outage"
    return "http_error"


class AIProvider(ABC):
    @abstractmethod
    async def generate_response(
        self, messages: List[Dict[str, str]], system_prompt: str
    ) -> Tuple[str, List[str]]:
        pass

    @property
    @abstractmethod
    def name(self) -> str:
        pass

    @property
    @abstractmethod
    def model_name(self) -> str:
        pass

    @property
    @abstractmethod
    def is_configured(self) -> bool:
        pass


class TerraGatewayProvider(AIProvider):
    """Primary Cloudflare Worker AI Gateway backed by Google Gemini."""

    SUPPORTED_LANGUAGES = {"en", "ar", "fr", "es", "de", "tr", "pt", "zh", "ru"}

    def __init__(self):
        self.url = (settings.terra_ai_gateway_url or "").strip()
        self.token = (settings.terra_ai_gateway_token or "").strip()
        self.model = (settings.terra_ai_gateway_model or "gemini-3.5-flash-lite").strip()

    @property
    def name(self) -> str:
        return "Terra AI Gateway (Gemini)"

    @property
    def model_name(self) -> str:
        return self.model

    @property
    def is_configured(self) -> bool:
        return (
            bool(self.url and self.url.startswith("http"))
            and bool(self.token and len(self.token) > 5)
        )

    async def generate_response(
        self,
        messages: List[Dict[str, str]],
        system_prompt: str,
        language: str = "en",
        temperature: float = 0.4,
        json_mode: bool = False,
    ) -> Tuple[str, List[str]]:
        lang = language if language in self.SUPPORTED_LANGUAGES else "en"
        headers = {
            "Authorization": f"Bearer {self.token}",
            "Content-Type": "application/json",
        }
        payload = {
            "messages": [{"role": m.get("role", "user"), "content": m.get("content", "")} for m in messages],
            "system_instruction": system_prompt,
            "language": lang,
            "temperature": temperature,
            "json_mode": json_mode,
            "model": self.model,
        }

        resp = None
        async with httpx.AsyncClient(timeout=45.0) as client:
            for attempt in range(3):
                try:
                    resp = await client.post(self.url, json=payload, headers=headers)
                    if resp.status_code in (429, 502, 503, 504) and attempt < 2:
                        logger.warning(f"Terra AI Gateway transient HTTP {resp.status_code}, retrying ({attempt + 1}/3)...")
                        await asyncio.sleep(1.5 * (attempt + 1))
                        continue
                    break
                except httpx.TimeoutException:
                    if attempt < 2:
                        await asyncio.sleep(1.5 * (attempt + 1))
                        continue
                    raise ProviderCallError("timeout", "Terra AI Gateway request timed out")
                except Exception as e:
                    raise ProviderCallError("network_error", type(e).__name__)

        if resp is None or resp.status_code != 200:
            status_code = resp.status_code if resp is not None else 503
            raise ProviderCallError(
                _categorize_http_error(status_code),
                f"Terra AI Gateway HTTP {status_code}",
            )

        try:
            data = resp.json()
            reply = (data.get("reply") or "").strip()
            if data.get("model"):
                self.model = str(data["model"])
        except Exception:
            raise ProviderCallError("invalid_response", "Malformed Terra AI Gateway JSON response")

        if not reply:
            raise ProviderCallError("invalid_response", "Empty Terra AI Gateway reply")

        return reply, []


class OpenAIProvider(AIProvider):
    def __init__(self):
        self.api_key = settings.openai_api_key
        self.model = settings.openai_model

    @property
    def name(self) -> str:
        return "OpenAI"

    @property
    def model_name(self) -> str:
        return self.model

    @property
    def is_configured(self) -> bool:
        return bool(self.api_key and len(self.api_key.strip()) > 5)

    async def generate_response(
        self, messages: List[Dict[str, str]], system_prompt: str
    ) -> Tuple[str, List[str]]:
        url = "https://api.openai.com/v1/chat/completions"
        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
        }
        tools_schema = [{"type": "function", "function": t} for t in TERRA_TOOL_DECLARATIONS]
        conv: List[Dict[str, Any]] = [{"role": "system", "content": system_prompt}] + list(messages)
        tools_called: List[str] = []

        async with httpx.AsyncClient(timeout=35.0) as client:
            for _ in range(3):
                payload = {
                    "model": self.model,
                    "messages": conv,
                    "tools": tools_schema,
                    "tool_choice": "auto",
                    "temperature": 0.6,
                    "max_tokens": 1500,
                }
                try:
                    resp = await client.post(url, json=payload, headers=headers)
                except httpx.TimeoutException:
                    raise ProviderCallError("timeout", "OpenAI request timed out")
                except Exception as e:
                    raise ProviderCallError("network_error", type(e).__name__)

                if resp.status_code != 200:
                    raise ProviderCallError(
                        _categorize_http_error(resp.status_code),
                        f"OpenAI HTTP {resp.status_code}",
                    )

                try:
                    data = resp.json()
                    msg = data["choices"][0]["message"]
                except Exception:
                    raise ProviderCallError("invalid_response", "Malformed OpenAI JSON response")

                tool_calls = msg.get("tool_calls") or []
                if not tool_calls:
                    content = msg.get("content") or ""
                    if not content:
                        raise ProviderCallError("invalid_response", "Empty OpenAI content")
                    return content, tools_called

                conv.append(msg)
                for tc in tool_calls:
                    fn_name = tc["function"]["name"]
                    tools_called.append(fn_name)
                    try:
                        fn_args = json.loads(tc["function"].get("arguments", "{}"))
                    except Exception:
                        fn_args = {}
                    tool_result = await execute_terra_tool(fn_name, fn_args)
                    conv.append({
                        "role": "tool",
                        "tool_call_id": tc["id"],
                        "content": tool_result,
                    })

        raise ProviderCallError("invalid_response", "Tool loop exceeded max turns")


class GeminiProvider(AIProvider):
    def __init__(self):
        self.api_key = settings.gemini_api_key
        self.model = settings.gemini_model

    @property
    def name(self) -> str:
        return "Google Gemini"

    @property
    def model_name(self) -> str:
        return self.model

    @property
    def is_configured(self) -> bool:
        return bool(self.api_key and len(self.api_key.strip()) > 5)

    async def generate_response(
        self, messages: List[Dict[str, str]], system_prompt: str
    ) -> Tuple[str, List[str]]:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{self.model}:generateContent?key={self.api_key}"
        contents: List[Dict[str, Any]] = []
        for m in messages:
            role = "user" if m.get("role") == "user" else "model"
            contents.append({"role": role, "parts": [{"text": m.get("content", "")}]})

        tools_decl = [{"functionDeclarations": TERRA_TOOL_DECLARATIONS}]
        tools_called: List[str] = []

        async with httpx.AsyncClient(timeout=35.0) as client:
            for _ in range(3):
                payload = {
                    "system_instruction": {"parts": [{"text": system_prompt}]},
                    "contents": contents,
                    "tools": tools_decl,
                    "generationConfig": {"temperature": 0.6, "maxOutputTokens": 1500},
                }
                try:
                    resp = await client.post(url, json=payload)
                except httpx.TimeoutException:
                    raise ProviderCallError("timeout", "Gemini request timed out")
                except Exception as e:
                    raise ProviderCallError("network_error", type(e).__name__)

                if resp.status_code != 200:
                    raise ProviderCallError(
                        _categorize_http_error(resp.status_code),
                        f"Gemini HTTP {resp.status_code}",
                    )

                try:
                    data = resp.json()
                    parts = data["candidates"][0]["content"]["parts"]
                except Exception:
                    raise ProviderCallError("invalid_response", "Malformed Gemini JSON response")

                fn_calls = [p["functionCall"] for p in parts if "functionCall" in p]
                if not fn_calls:
                    texts = [p.get("text", "") for p in parts if "text" in p]
                    text = "\n".join(texts).strip()
                    if not text:
                        raise ProviderCallError("invalid_response", "Empty Gemini response text")
                    return text, tools_called

                contents.append({"role": "model", "parts": parts})
                fn_responses = []
                for fc in fn_calls:
                    fn_name = fc["name"]
                    tools_called.append(fn_name)
                    tool_result = await execute_terra_tool(fn_name, fc.get("args", {}))
                    fn_responses.append({
                        "functionResponse": {
                            "name": fn_name,
                            "response": json.loads(tool_result),
                        }
                    })
                contents.append({"role": "user", "parts": fn_responses})

        raise ProviderCallError("invalid_response", "Gemini tool loop exceeded max turns")


class AnthropicProvider(AIProvider):
    def __init__(self):
        self.api_key = settings.anthropic_api_key
        self.model = settings.anthropic_model

    @property
    def name(self) -> str:
        return "Anthropic Claude"

    @property
    def model_name(self) -> str:
        return self.model

    @property
    def is_configured(self) -> bool:
        return bool(self.api_key and len(self.api_key.strip()) > 5)

    async def generate_response(
        self, messages: List[Dict[str, str]], system_prompt: str
    ) -> Tuple[str, List[str]]:
        url = "https://api.anthropic.com/v1/messages"
        headers = {
            "x-api-key": self.api_key,
            "anthropic-version": "2023-06-01",
            "content-type": "application/json",
        }
        anthropic_messages = [
            {"role": "user" if m["role"] == "user" else "assistant", "content": m["content"]}
            for m in messages
        ]
        payload = {
            "model": self.model,
            "system": system_prompt,
            "messages": anthropic_messages,
            "max_tokens": 1500,
        }
        async with httpx.AsyncClient(timeout=35.0) as client:
            try:
                resp = await client.post(url, json=payload, headers=headers)
            except httpx.TimeoutException:
                raise ProviderCallError("timeout", "Anthropic request timed out")
            except Exception as e:
                raise ProviderCallError("network_error", type(e).__name__)

            if resp.status_code != 200:
                raise ProviderCallError(
                    _categorize_http_error(resp.status_code),
                    f"Anthropic HTTP {resp.status_code}",
                )

            try:
                data = resp.json()
                return data["content"][0]["text"], []
            except Exception:
                raise ProviderCallError("invalid_response", "Malformed Anthropic JSON response")


class OfflineScientificExpertProvider(AIProvider):
    """
    Emergency Offline Fallback Expert.
    Used ONLY when no online LLM API key is configured or when the online provider fails.
    """

    @property
    def name(self) -> str:
        return "Offline Scientific Fallback"

    @property
    def model_name(self) -> str:
        return "rule-based-scientific-fallback"

    @property
    def is_configured(self) -> bool:
        return True

    async def generate_response(
        self, messages: List[Dict[str, str]], system_prompt: str
    ) -> Tuple[str, List[str]]:
        last_query = messages[-1]["content"].lower() if messages else ""
        is_arabic = any("\u0600" <= char <= "\u06FF" for char in last_query)

        if is_arabic:
            return (
                "⚠️ **تنبيه: وضع عدم الاتصال الاحتياطي (Offline Fallback)** — لم يتم إعداد مفتاح الذكاء الاصطناعي السحابي (`OPENAI_API_KEY` أو `GEMINI_API_KEY` أو `ANTHROPIC_API_KEY`) في `backend/.env`، أو تعذر الاتصال حالياً.\n\n"
                "للحصول على إجابات تفاعلية حية لأي سؤال مفتوح، أضف مفتاح المزود في ملف `backend/.env`. "
                "في هذه الأثناء، يمكنك استخدام أدوات المنصة الحية مباشرة:\n"
                "- **الأرض الحية (`/map`)**: لفحص المناخ والتربة والإشعاع الشمسي.\n"
                "- **استوديو المشاريع (`/studio`)**: لحساب دراسة الجدوى والتكلفة والعائد ROI.\n"
                "- **الأقمار الصناعية (`/modules/satellite`)**: لاستخراج صور Sentinel-2 وحساب NDVI الحقيقي."
            ), []

        return (
            "⚠️ **Offline Fallback Mode Active** — No live LLM provider key (`OPENAI_API_KEY`, `GEMINI_API_KEY`, or `ANTHROPIC_API_KEY`) is currently configured in `backend/.env`, or the online provider is temporarily unreachable.\n\n"
            "To enable full open-ended generative AI answers and live tool calling, configure an API key in `backend/.env`. "
            "Meanwhile, all deterministic scientific modules remain active:\n"
            "- **Living Earth (`/map`)** for location climate & soil inspection\n"
            "- **Project Studio (`/studio`)** for CAPEX/OPEX/ROI feasibility\n"
            "- **Satellite NDVI (`/modules/satellite`)** for live Sentinel-2 & Landsat-9 retrieval"
        ), []


class AIProviderManager:
    """Manages online AI provider selection, safe diagnostic logging, and transparent fallback."""

    def __init__(self):
        self.online_providers: List[AIProvider] = [
            TerraGatewayProvider(),
            OpenAIProvider(),
            GeminiProvider(),
            AnthropicProvider(),
        ]
        self.fallback_provider = OfflineScientificExpertProvider()

    def _select_online_provider(self) -> Optional[AIProvider]:
        pref = (settings.ai_provider or "auto").lower().strip()
        by_key = {
            "gateway": self.online_providers[0],
            "openai": self.online_providers[1],
            "gemini": self.online_providers[2],
            "anthropic": self.online_providers[3],
        }
        if pref in by_key:
            p = by_key[pref]
            return p if p.is_configured else None
        configured = [p for p in self.online_providers if p.is_configured]
        return configured[0] if configured else None

    def get_status(self) -> Dict[str, Any]:
        active = self._select_online_provider()
        if active:
            return {
                "online_configured": True,
                "mode": "online",
                "status_code": "online_operational",
                "provider": active.name,
                "model": active.model_name,
                "required_env_vars": [
                    "TERRA_AI_GATEWAY_URL",
                    "TERRA_AI_GATEWAY_TOKEN",
                    "GEMINI_API_KEY",
                    "OPENAI_API_KEY",
                    "ANTHROPIC_API_KEY",
                ],
            }
        return {
            "online_configured": False,
            "mode": "offline_fallback",
            "status_code": "missing_configuration",
            "provider": self.fallback_provider.name,
            "model": self.fallback_provider.model_name,
            "required_env_vars": [
                "TERRA_AI_GATEWAY_URL",
                "TERRA_AI_GATEWAY_TOKEN",
                "GEMINI_API_KEY",
                "OPENAI_API_KEY",
                "ANTHROPIC_API_KEY",
            ],
            "configuration_hint": "Set TERRA_AI_GATEWAY_URL and TERRA_AI_GATEWAY_TOKEN (or GEMINI_API_KEY / OPENAI_API_KEY) in backend/.env and restart the backend.",
        }

    async def _invoke_provider(
        self,
        provider: AIProvider,
        messages: List[Dict[str, str]],
        system_prompt: str,
        language: str = "en",
    ) -> Tuple[str, List[str]]:
        if isinstance(provider, TerraGatewayProvider):
            return await provider.generate_response(messages, system_prompt, language=language)
        return await provider.generate_response(messages, system_prompt)

    async def stream_chat(
        self, messages: List[Dict[str, str]], system_prompt: str, language: str = "en"
    ) -> AsyncGenerator[str, None]:
        """
        Streams SSE JSON events:
        - {"type": "meta", "mode": ..., "provider": ..., "model": ...}
        - {"type": "chunk", "text": "..."}
        - {"type": "done", "tools_called": [...], "response_time_ms": ...}
        """
        t0 = time.perf_counter()
        active = self._select_online_provider()
        trimmed = messages[-16:]

        if not active:
            resp_text, tools = await self.fallback_provider.generate_response(trimmed, system_prompt)
            elapsed_ms = round((time.perf_counter() - t0) * 1000, 1)
            yield f"data: {json.dumps({'type': 'meta', 'mode': 'offline_fallback', 'provider': self.fallback_provider.name, 'model': self.fallback_provider.model_name, 'error_category': 'missing_api_key'})}\n\n"
            yield f"data: {json.dumps({'type': 'chunk', 'text': resp_text})}\n\n"
            yield f"data: {json.dumps({'type': 'done', 'tools_called': tools, 'response_time_ms': elapsed_ms})}\n\n"
            return

        # Run generation and stream output smoothly
        yield f"data: {json.dumps({'type': 'meta', 'mode': 'online', 'provider': active.name, 'model': active.model_name})}\n\n"
        try:
            resp_text, tools = await self._invoke_provider(active, trimmed, system_prompt, language=language)

            # Progressive chunk emission for responsive UI
            chunk_size = 36
            for i in range(0, len(resp_text), chunk_size):
                yield f"data: {json.dumps({'type': 'chunk', 'text': resp_text[i:i+chunk_size]})}\n\n"

            elapsed_ms = round((time.perf_counter() - t0) * 1000, 1)
            logger.info(
                "AI_STREAM_DIAGNOSTIC provider=%s model=%s mode=online external_succeeded=true response_time_ms=%.1f tools=%s",
                active.name,
                active.model_name,
                elapsed_ms,
                ",".join(tools) if tools else "none",
            )
            yield f"data: {json.dumps({'type': 'done', 'tools_called': tools, 'response_time_ms': elapsed_ms})}\n\n"
        except ProviderCallError as e:
            logger.warning(
                "AI_STREAM_DIAGNOSTIC provider=%s model=%s mode=online external_succeeded=false error_category=%s",
                active.name,
                active.model_name,
                e.category,
            )
            fallback_text, _ = await self.fallback_provider.generate_response(trimmed, system_prompt)
            yield f"data: {json.dumps({'type': 'meta', 'mode': 'offline_fallback', 'provider': self.fallback_provider.name, 'model': self.fallback_provider.model_name, 'error_category': e.category})}\n\n"
            yield f"data: {json.dumps({'type': 'chunk', 'text': fallback_text})}\n\n"
            yield f"data: {json.dumps({'type': 'done', 'tools_called': [], 'response_time_ms': round((time.perf_counter() - t0) * 1000, 1)})}\n\n"

    async def chat(
        self, messages: List[Dict[str, str]], system_prompt: str, language: str = "en"
    ) -> Dict[str, Any]:
        t0 = time.perf_counter()
        active = self._select_online_provider()
        trimmed = messages[-16:]

        if not active:
            resp_text, tools = await self.fallback_provider.generate_response(trimmed, system_prompt)
            elapsed_ms = round((time.perf_counter() - t0) * 1000, 1)
            logger.info(
                "AI_DIAGNOSTIC provider=%s model=%s mode=offline_fallback external_succeeded=false fallback_used=true response_time_ms=%.1f error_category=missing_api_key",
                self.fallback_provider.name,
                self.fallback_provider.model_name,
                elapsed_ms,
            )
            return {
                "response": resp_text,
                "provider_used": self.fallback_provider.name,
                "model": self.fallback_provider.model_name,
                "mode": "offline_fallback",
                "fallback_used": True,
                "error_category": "missing_api_key",
                "tools_called": tools,
                "response_time_ms": elapsed_ms,
                "status": "offline_fallback",
                "configuration_hint": "Set TERRA_AI_GATEWAY_URL and TERRA_AI_GATEWAY_TOKEN (or OPENAI_API_KEY / GEMINI_API_KEY) in backend/.env",
            }

        error_category = "none"
        try:
            resp_text, tools = await self._invoke_provider(active, trimmed, system_prompt, language=language)
            elapsed_ms = round((time.perf_counter() - t0) * 1000, 1)
            logger.info(
                "AI_DIAGNOSTIC provider=%s model=%s mode=online external_succeeded=true fallback_used=false response_time_ms=%.1f error_category=none tools=%s",
                active.name,
                active.model_name,
                elapsed_ms,
                ",".join(tools) if tools else "none",
            )
            return {
                "response": resp_text,
                "provider_used": f"{active.name} ({active.model_name})",
                "model": active.model_name,
                "mode": "online",
                "fallback_used": False,
                "error_category": "none",
                "tools_called": tools,
                "response_time_ms": elapsed_ms,
                "status": "success",
            }
        except ProviderCallError as e:
            error_category = e.category
            logger.warning(
                "AI_DIAGNOSTIC provider=%s model=%s mode=online external_succeeded=false fallback_used=true error_category=%s detail=%s",
                active.name,
                active.model_name,
                error_category,
                str(e),
            )
        except Exception as e:
            error_category = "unexpected_error"
            logger.warning(
                "AI_DIAGNOSTIC provider=%s model=%s mode=online external_succeeded=false fallback_used=true error_category=unexpected_error detail=%s",
                active.name,
                active.model_name,
                type(e).__name__,
            )

        resp_text, tools = await self.fallback_provider.generate_response(messages, system_prompt)
        elapsed_ms = round((time.perf_counter() - t0) * 1000, 1)
        return {
            "response": resp_text,
            "provider_used": self.fallback_provider.name,
            "model": self.fallback_provider.model_name,
            "mode": "offline_fallback",
            "fallback_used": True,
            "error_category": error_category,
            "tools_called": tools,
            "response_time_ms": elapsed_ms,
            "status": "fallback_applied",
        }


ai_manager = AIProviderManager()
