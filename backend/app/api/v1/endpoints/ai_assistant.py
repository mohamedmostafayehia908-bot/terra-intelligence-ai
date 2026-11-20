from fastapi import APIRouter
from app.schemas.analysis import AIChatRequest
from app.ai.provider import ai_manager
from app.ai.context_builder import ContextBuilder
from app.engines.environmental_engine import EnvironmentalEngine

router = APIRouter()
env_engine = EnvironmentalEngine()

@router.post("/chat")
async def chat_with_assistant(payload: AIChatRequest):
    location_data = None
    if payload.latitude is not None and payload.longitude is not None:
        try:
            location_data = await env_engine.analyze_location(payload.latitude, payload.longitude)
        except Exception:
            pass

    system_prompt = ContextBuilder.build_system_prompt(location_data, language=payload.language)
    messages = [{"role": "user", "content": payload.message}]

    response = await ai_manager.chat(messages, system_prompt)
    return response
