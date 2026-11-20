from fastapi import APIRouter
from app.schemas.analysis import SolarAnalysisRequest, WindAnalysisRequest, HybridAnalysisRequest, AnalysisLocationRequest
from app.engines.energy_engine import EnergyEngine

router = APIRouter()
engine = EnergyEngine()

@router.post("/analyze")
async def analyze_full_energy(payload: AnalysisLocationRequest):
    solar = await engine.analyze_solar(payload.latitude, payload.longitude)
    wind = await engine.analyze_wind(payload.latitude, payload.longitude)
    hybrid = await engine.analyze_hybrid(payload.latitude, payload.longitude)
    return {
        "solar": solar,
        "wind": wind,
        "hybrid": hybrid,
        "summary": "Full renewable energy evaluation completed using NASA POWER climatological parameters.",
    }

@router.post("/solar")
async def analyze_solar(payload: SolarAnalysisRequest):
    return await engine.analyze_solar(
        lat=payload.latitude,
        lon=payload.longitude,
        available_area_m2=payload.available_area_m2 or 1000.0,
        required_capacity_kw=payload.required_capacity_kw,
        panel_efficiency=payload.panel_efficiency or 0.19,
    )

@router.post("/wind")
async def analyze_wind(payload: WindAnalysisRequest):
    return await engine.analyze_wind(
        lat=payload.latitude,
        lon=payload.longitude,
        hub_height_m=payload.hub_height_m or 80.0,
    )

@router.post("/hybrid")
async def analyze_hybrid(payload: HybridAnalysisRequest):
    return await engine.analyze_hybrid(
        lat=payload.latitude,
        lon=payload.longitude,
        available_area_m2=payload.available_area_m2 or 2000.0,
    )
