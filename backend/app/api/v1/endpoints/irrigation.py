from fastapi import APIRouter
from app.schemas.analysis import IrrigationAnalysisRequest
from app.engines.irrigation_engine import IrrigationEngine

router = APIRouter()
engine = IrrigationEngine()

@router.post("/analyze")
async def analyze_irrigation(payload: IrrigationAnalysisRequest):
    precip = payload.monthly_precip_mm or {
        "JAN": 25.0, "FEB": 20.0, "MAR": 15.0, "APR": 10.0,
        "MAY": 5.0, "JUN": 2.0, "JUL": 1.0, "AUG": 1.0,
        "SEP": 5.0, "OCT": 15.0, "NOV": 20.0, "DEC": 30.0,
    }
    return engine.calculate_irrigation_schedule(
        crop_name=payload.crop_name,
        kc_mid=payload.kc_mid or 1.15,
        annual_et0_daily_mean=payload.annual_et0_daily_mean or 4.2,
        monthly_precip_mm=precip,
        irrigation_method=payload.irrigation_method,
        area_hectares=payload.area_hectares,
    )
