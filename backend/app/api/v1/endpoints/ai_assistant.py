from typing import List, Dict, Optional
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, desc
from pydantic import BaseModel

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.models.ai_conversation import AIConversation, AIMessage
from app.schemas.analysis import AIChatRequest
from app.ai.provider import ai_manager
from app.ai.context_builder import ContextBuilder
from app.engines.environmental_engine import EnvironmentalEngine

router = APIRouter()
env_engine = EnvironmentalEngine()


class ConversationCreateRequest(BaseModel):
    title: Optional[str] = "Environmental Consultation"
    project_id: Optional[str] = None


_ACTION_LABELS: Dict[str, Dict[str, str]] = {
    "studio": {
        "en": "Open Project Studio",
        "ar": "فتح استوديو المشاريع",
        "fr": "Ouvrir Project Studio",
        "es": "Abrir Project Studio",
        "de": "Project Studio öffnen",
        "tr": "Proje Stüdyosunu Aç",
        "pt": "Abrir Project Studio",
        "zh": "打开项目工作室",
    },
    "crops": {
        "en": "Open Crop Explorer",
        "ar": "مستكشف المحاصيل",
        "fr": "Explorateur de cultures",
        "es": "Explorador de cultivos",
        "de": "Pflanzen-Explorer öffnen",
        "tr": "Bitki Gezginini Aç",
        "pt": "Explorador de Culturas",
        "zh": "打开作物浏览器",
    },
    "energy": {
        "en": "Solar & Wind Analyzer",
        "ar": "تحليل الطاقة المتجددة",
        "fr": "Analyseur Solaire & Éolien",
        "es": "Analizador Solar y Eólico",
        "de": "Solar- & Windanalyse",
        "tr": "Güneş ve Rüzgar Analizörü",
        "pt": "Analisador Solar e Eólico",
        "zh": "太阳能与风能分析器",
    },
    "map": {
        "en": "Explore Living Earth",
        "ar": "استكشاف الأرض الحية",
        "fr": "Explorer Living Earth",
        "es": "Explorar Living Earth",
        "de": "Living Earth erkunden",
        "tr": "Living Earth’ü Keşfet",
        "pt": "Explorar Living Earth",
        "zh": "探索地球实景",
    },
}


def _infer_suggested_actions(message: str, language: str) -> List[Dict[str, str]]:
    text = (message or "").lower()
    lang = "ar" if (language == "ar" or any("\u0600" <= ch <= "\u06FF" for ch in text)) else (language if language in _ACTION_LABELS["studio"] else "en")

    actions: List[Dict[str, str]] = []
    if any(k in text for k in ["project", "plan", "feasibility", "budget", "roi", "مشروع", "جدوى", "دراسة", "تكلفة", "فدان"]):
        actions.append({"label": _ACTION_LABELS["studio"][lang], "href": "/studio"})
    if any(k in text for k in ["crop", "wheat", "tomato", "olive", "palm", "soil", "محصول", "قمح", "زيتون", "نخيل", "تربة", "زراعة"]):
        actions.append({"label": _ACTION_LABELS["crops"][lang], "href": "/crops"})
    if any(k in text for k in ["solar", "wind", "energy", "pv", "طاقة", "شمسية", "رياح", "كهرباء"]):
        actions.append({"label": _ACTION_LABELS["energy"][lang], "href": "/modules/energy"})
    if any(k in text for k in ["map", "location", "earth", "satellite", "خريطة", "موقع", "أرض", "قمر"]):
        actions.append({"label": _ACTION_LABELS["map"][lang], "href": "/map"})
    if not actions:
        actions = [
            {"label": _ACTION_LABELS["studio"][lang], "href": "/studio"},
            {"label": _ACTION_LABELS["map"][lang], "href": "/map"},
        ]
    return actions[:3]


async def _prepare_context(payload: AIChatRequest):
    if not payload.message or not payload.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty")
    if len(payload.message) > 8000:
        raise HTTPException(status_code=400, detail="Message exceeds maximum 8000 character limit")

    location_data = None
    if payload.latitude is not None and payload.longitude is not None:
        try:
            location_data = await env_engine.analyze_location(payload.latitude, payload.longitude)
        except Exception:
            pass

    system_prompt = ContextBuilder.build_system_prompt(
        location_data,
        language=payload.language,
        page_context=payload.page_context,
        sensor_telemetry=payload.sensor_telemetry,
    )

    messages: List[Dict[str, str]] = []
    if payload.history:
        for turn in payload.history[-15:]:
            role = turn.get("role", "user")
            content = str(turn.get("content", ""))[:4000]
            if role in ("user", "assistant") and content:
                messages.append({"role": role, "content": content})

    messages.append({"role": "user", "content": payload.message})
    return system_prompt, messages


@router.get("/status")
async def get_ai_status():
    return ai_manager.get_status()


@router.post("/chat")
async def chat_with_assistant(payload: AIChatRequest):
    system_prompt, messages = await _prepare_context(payload)
    response = await ai_manager.chat(messages, system_prompt, language=payload.language)
    response["suggested_actions"] = _infer_suggested_actions(payload.message, payload.language)
    return response


@router.post("/chat/stream")
async def stream_chat_with_assistant(payload: AIChatRequest):
    system_prompt, messages = await _prepare_context(payload)
    return StreamingResponse(
        ai_manager.stream_chat(messages, system_prompt, language=payload.language),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
        },
    )


@router.get("/conversations")
async def list_conversations(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    stmt = (
        select(AIConversation)
        .where(AIConversation.user_id == current_user.id)
        .order_by(desc(AIConversation.updated_at))
        .limit(30)
    )
    res = await db.execute(stmt)
    convs = res.scalars().all()
    return [
        {
            "id": c.id,
            "title": c.title,
            "project_id": c.project_id,
            "created_at": c.created_at,
            "updated_at": c.updated_at,
        }
        for c in convs
    ]


@router.post("/conversations")
async def create_conversation(
    payload: ConversationCreateRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    conv = AIConversation(
        user_id=current_user.id,
        title=(payload.title or "Environmental Consultation")[:255],
        project_id=payload.project_id,
    )
    db.add(conv)
    await db.commit()
    await db.refresh(conv)
    return {"id": conv.id, "title": conv.title, "created_at": conv.created_at}


@router.get("/conversations/{conv_id}")
async def get_conversation(
    conv_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(AIConversation).where(
        AIConversation.id == conv_id,
        AIConversation.user_id == current_user.id,
    )
    res = await db.execute(stmt)
    conv = res.scalar_one_or_none()
    if not conv:
        raise HTTPException(status_code=404, detail="Conversation not found")

    msg_stmt = (
        select(AIMessage)
        .where(AIMessage.conversation_id == conv.id)
        .order_by(AIMessage.created_at)
    )
    msg_res = await db.execute(msg_stmt)
    msgs = msg_res.scalars().all()

    return {
        "id": conv.id,
        "title": conv.title,
        "messages": [
            {
                "role": m.role,
                "content": m.content,
                "provider": m.provider,
                "created_at": m.created_at,
            }
            for m in msgs
        ],
    }


@router.delete("/conversations/{conv_id}")
async def delete_conversation(
    conv_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(AIConversation).where(
        AIConversation.id == conv_id,
        AIConversation.user_id == current_user.id,
    )
    res = await db.execute(stmt)
    conv = res.scalar_one_or_none()
    if not conv:
        raise HTTPException(status_code=404, detail="Conversation not found")

    await db.delete(conv)
    await db.commit()
    return {"message": "Conversation deleted"}
