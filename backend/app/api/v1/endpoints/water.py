from fastapi import APIRouter
from app.schemas.analysis import AnalysisLocationRequest
from app.engines.water_engine import WaterEngine

router = APIRouter()
engine = WaterEngine()

@router.post("/analyze")
async def analyze_water(payload: AnalysisLocationRequest):
    return await engine.analyze_water_resources(payload.latitude, payload.longitude)
