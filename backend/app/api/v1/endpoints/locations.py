from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.schemas.location import CoordinateInput, GeocodeQuery, LocationCompareRequest
from app.integrations.nominatim import NominatimClient
from app.engines.environmental_engine import EnvironmentalEngine

router = APIRouter()
nominatim = NominatimClient()
env_engine = EnvironmentalEngine()

@router.post("/geocode")
async def geocode(payload: GeocodeQuery):
    if not payload.query or len(payload.query.strip()) < 2:
        raise HTTPException(status_code=400, detail="Search query must be at least 2 characters")
    results = await nominatim.search(payload.query.strip())
    return {"results": results}

@router.post("/reverse-geocode")
async def reverse_geocode(payload: CoordinateInput):
    result = await nominatim.reverse(payload.latitude, payload.longitude)
    return result

@router.post("/profile")
async def location_profile(payload: CoordinateInput):
    profile = await env_engine.analyze_location(payload.latitude, payload.longitude)
    return profile

@router.post("/compare")
async def compare_locations(payload: LocationCompareRequest):
    if len(payload.coordinates) < 2:
        raise HTTPException(status_code=400, detail="Select at least 2 locations to compare")
    if len(payload.coordinates) > 5:
        raise HTTPException(status_code=400, detail="Maximum 5 locations can be compared simultaneously")

    comparisons = []
    for coord in payload.coordinates:
        res = await env_engine.analyze_location(coord.latitude, coord.longitude)
        comparisons.append({
            "name": res["location"]["display_name"],
            "latitude": coord.latitude,
            "longitude": coord.longitude,
            "country": res["location"]["country"],
            "elevation_m": res["location"]["elevation_m"],
            "climate_classification": res["climate_classification"]["code"],
            "environmental_score": res["environmental_score"],
            "annual_mean_temp_c": res["metrics"]["annual_mean_temperature_c"],
            "annual_precipitation_mm": res["metrics"]["annual_precipitation_mm"],
            "annual_solar_kwh_m2": res["metrics"]["annual_solar_radiation_kwh_m2"],
            "annual_wind_ms": res["metrics"]["annual_mean_wind_speed_ms"],
        })

    # Rank by environmental score
    comparisons.sort(key=lambda x: x["environmental_score"], reverse=True)

    return {
        "comparison_count": len(comparisons),
        "locations": comparisons,
        "recommendation": f"Top ranked location: {comparisons[0]['name']} (Score: {comparisons[0]['environmental_score']}/100)",
    }
