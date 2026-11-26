from fastapi import APIRouter
from app.schemas.analysis import SustainabilityPlanRequest, StudioBlueprintRequest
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

@router.post("/studio-blueprint")
async def generate_studio_blueprint(payload: StudioBlueprintRequest):
    return await planner.generate_studio_blueprint(
        lat=payload.latitude,
        lon=payload.longitude,
        project_type=payload.project_type,
        area_hectares=payload.area_hectares,
        budget_usd=payload.budget_usd,
        water_source=payload.water_source,
        language=payload.language,
        preferred_crops=payload.preferred_crops,
    )
