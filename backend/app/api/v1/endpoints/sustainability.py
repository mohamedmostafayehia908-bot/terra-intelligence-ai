from fastapi import APIRouter
from app.schemas.analysis import SustainabilityPlanRequest, StudioBlueprintRequest
from app.engines.sustainability_planner import SustainabilityPlanner
from app.ai.provider import ai_manager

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
    blueprint = await planner.generate_studio_blueprint(
        lat=payload.latitude,
        lon=payload.longitude,
        project_type=payload.project_type,
        area_hectares=payload.area_hectares,
        budget_usd=payload.budget_usd,
        water_source=payload.water_source,
        language=payload.language,
        preferred_crops=payload.preferred_crops,
    )

    if ai_manager._select_online_provider() is not None:
        try:
            fm = blueprint.get("financial_model", {})
            prompt = (
                f"Generate a concise 3-bullet executive business & sustainability recommendation for a "
                f"{payload.project_type} project ({payload.area_hectares} ha, budget ${payload.budget_usd:,.0f}, "
                f"water source: {payload.water_source}). "
                f"Modeled CAPEX: ${fm.get('total_capex_usd', 0):,.0f}, "
                f"Annual Revenue: ${fm.get('annual_revenue_usd', 0):,.0f}, "
                f"Payback: {fm.get('payback_years', 'N/A')} years, "
                f"ROI: {fm.get('roi_pct', 'N/A')}%."
            )
            ai_res = await ai_manager.chat(
                messages=[{"role": "user", "content": prompt}],
                system_prompt="You are Terra Project Studio AI Advisor. Be concise, practical, and cite only the provided numbers.",
                language=payload.language,
            )
            if not ai_res.get("fallback_used"):
                blueprint["ai_business_summary"] = ai_res.get("response")
        except Exception:
            pass

    return blueprint
