from fastapi import APIRouter
from app.schemas.analysis import CarbonEstimateRequest
from app.engines.carbon_engine import CarbonEngine

router = APIRouter()
engine = CarbonEngine()

@router.post("/estimate")
async def estimate_carbon(payload: CarbonEstimateRequest):
    return engine.estimate_emissions(
        annual_electricity_kwh=payload.annual_electricity_kwh,
        renewable_electricity_kwh=payload.renewable_electricity_kwh,
        diesel_liters=payload.diesel_liters,
        nitrogen_fertilizer_kg=payload.nitrogen_fertilizer_kg,
        agricultural_area_ha=payload.agricultural_area_ha,
        crop_type=payload.crop_type,
    )
