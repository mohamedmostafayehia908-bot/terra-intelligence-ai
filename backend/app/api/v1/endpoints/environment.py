from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.schemas.analysis import AnalysisLocationRequest
from app.engines.environmental_engine import EnvironmentalEngine
from app.models.analysis import EnvironmentalAnalysis

router = APIRouter()
engine = EnvironmentalEngine()

@router.post("/analyze")
async def analyze_environment(payload: AnalysisLocationRequest, db: AsyncSession = Depends(get_db)):
    result = await engine.analyze_location(payload.latitude, payload.longitude)
    
    # Store record if project_id is provided
    if payload.project_id:
        record = EnvironmentalAnalysis(
            project_id=payload.project_id,
            location_id=f"loc_{payload.latitude:.2f}_{payload.longitude:.2f}",
            temperature_data=result["monthly_profiles"]["temperature_c"],
            precipitation_data=result["monthly_profiles"]["precipitation_mm_day"],
            solar_radiation_data=result["monthly_profiles"]["solar_radiation_kwh_m2_day"],
            wind_data=result["monthly_profiles"]["wind_speed_ms"],
            environmental_score=result["environmental_score"],
            climate_classification=result["climate_classification"]["code"],
            data_quality_info=result["data_quality"],
            data_sources=result["data_quality"]["sources"],
        )
        db.add(record)
        await db.commit()

    return result
