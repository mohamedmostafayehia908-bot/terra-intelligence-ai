from fastapi import APIRouter
from app.schemas.analysis import SatelliteAnalysisRequest
from app.integrations.planetary_computer import PlanetaryComputerClient

router = APIRouter()
sat_client = PlanetaryComputerClient()


@router.post("/analyze")
async def analyze_satellite(payload: SatelliteAnalysisRequest):
    return await sat_client.search_and_analyze(
        lat=payload.latitude,
        lon=payload.longitude,
        collection=payload.collection,
        start_date=payload.start_date,
        end_date=payload.end_date,
        max_cloud_cover=payload.max_cloud_cover,
    )
