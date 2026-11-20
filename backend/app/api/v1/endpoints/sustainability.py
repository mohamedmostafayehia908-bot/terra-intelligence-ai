from fastapi import APIRouter
from app.schemas.analysis import SustainabilityPlanRequest
from app.engines.sustainability_planner import SustainabilityPlanner

router = APIRouter()
planner = SustainabilityPlanner()

@router.post("/generate")
async def generate_sustainability_plan(payload: SustainabilityPlanRequest):
    return await planner.generate_plan(
        lat=payload.latitude,
        lon=payload.longitude,
        available_area_ha=payload.available_area_ha,
        energy_demand_kwh_yr=payload.energy_demand_kwh_yr,
        preferred_crops=payload.preferred_crops,
    )
