from fastapi import APIRouter
from app.schemas.analysis import DigitalTwinRequest
from app.engines.digital_twin_engine import DigitalTwinEngine

router = APIRouter()
engine = DigitalTwinEngine()

@router.post("/scenarios")
async def simulate_scenarios(payload: DigitalTwinRequest):
    return await engine.simulate_scenarios(
        lat=payload.latitude,
        lon=payload.longitude,
        scenarios=payload.scenarios,
    )
