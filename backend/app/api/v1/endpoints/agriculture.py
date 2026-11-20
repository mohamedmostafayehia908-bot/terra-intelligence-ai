from fastapi import APIRouter
from app.schemas.analysis import AgricultureAnalysisRequest
from app.engines.agriculture_engine import AgricultureEngine

router = APIRouter()
engine = AgricultureEngine()

@router.post("/analyze")
async def analyze_agriculture(payload: AgricultureAnalysisRequest):
    return await engine.analyze_location(
        lat=payload.latitude,
        lon=payload.longitude,
        soil_ph=payload.soil_ph or 6.8,
        irrigation_available=payload.irrigation_available or False,
        selected_crop_names=payload.preferred_crops,
    )

@router.post("/recommend")
async def recommend_crops(payload: AgricultureAnalysisRequest):
    res = await engine.analyze_location(
        lat=payload.latitude,
        lon=payload.longitude,
        soil_ph=payload.soil_ph or 6.8,
        irrigation_available=payload.irrigation_available or False,
    )
    return {
        "recommended_crops": res["recommended_crops"],
        "agroclimate": res["location_agroclimate"],
    }
