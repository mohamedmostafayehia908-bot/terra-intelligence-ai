from fastapi import APIRouter
from app.schemas.analysis import WasteAnalysisRequest
from app.engines.waste_engine import WasteToResourceEngine

router = APIRouter()
engine = WasteToResourceEngine()

@router.post("/analyze")
async def analyze_waste(payload: WasteAnalysisRequest):
    return engine.analyze_crop_waste(
        crop_type=payload.crop_type,
        crop_grain_yield_tonnes=payload.crop_grain_yield_tonnes,
        area_ha=payload.area_ha,
    )
