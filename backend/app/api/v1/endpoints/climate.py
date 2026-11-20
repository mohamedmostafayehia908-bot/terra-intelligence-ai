from fastapi import APIRouter
from app.schemas.analysis import AnalysisLocationRequest
from app.engines.climate_engine import ClimateEngine

router = APIRouter()
engine = ClimateEngine()

@router.post("/analyze")
async def analyze_climate(payload: AnalysisLocationRequest):
    return await engine.analyze_climate_risks(payload.latitude, payload.longitude)
