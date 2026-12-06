from typing import Optional, Dict, Any, List
from pydantic import BaseModel, Field

class AnalysisLocationRequest(BaseModel):
    latitude: float = Field(..., ge=-90.0, le=90.0)
    longitude: float = Field(..., ge=-180.0, le=180.0)
    project_id: Optional[str] = None

class SatelliteAnalysisRequest(AnalysisLocationRequest):
    collection: str = "sentinel-2-l2a"
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    max_cloud_cover: float = Field(40.0, ge=0.0, le=100.0)

class SolarAnalysisRequest(AnalysisLocationRequest):
    available_area_m2: Optional[float] = 1000.0
    required_capacity_kw: Optional[float] = None
    panel_efficiency: Optional[float] = 0.19

class WindAnalysisRequest(AnalysisLocationRequest):
    hub_height_m: Optional[float] = 80.0

class HybridAnalysisRequest(AnalysisLocationRequest):
    available_area_m2: Optional[float] = 2000.0

class AgricultureAnalysisRequest(AnalysisLocationRequest):
    soil_ph: Optional[float] = 6.8
    irrigation_available: Optional[bool] = False
    preferred_crops: Optional[List[str]] = None

class IrrigationAnalysisRequest(BaseModel):
    crop_name: str = "Wheat"
    kc_mid: Optional[float] = 1.15
    irrigation_method: str = "drip"
    area_hectares: float = 10.0
    annual_et0_daily_mean: Optional[float] = 4.2
    monthly_precip_mm: Optional[Dict[str, float]] = None

class DigitalTwinRequest(BaseModel):
    latitude: float
    longitude: float
    scenarios: List[Dict[str, Any]]

class CarbonEstimateRequest(BaseModel):
    annual_electricity_kwh: float = 50000.0
    renewable_electricity_kwh: float = 0.0
    diesel_liters: float = 2000.0
    nitrogen_fertilizer_kg: float = 1500.0
    agricultural_area_ha: float = 20.0
    crop_type: str = "Wheat"

class WasteAnalysisRequest(BaseModel):
    crop_type: str = "Wheat"
    crop_grain_yield_tonnes: float = 80.0
    area_ha: float = 20.0

class SustainabilityPlanRequest(BaseModel):
    latitude: float
    longitude: float
    project_id: Optional[str] = None
    available_area_ha: float = 15.0
    energy_demand_kwh_yr: float = 75000.0
    preferred_crops: Optional[List[str]] = None

class StudioBlueprintRequest(BaseModel):
    latitude: float
    longitude: float
    project_type: str = "hybrid_agrisolar"
    area_hectares: float = 5.0
    budget_usd: float = 45000.0
    water_source: str = "drip_well"
    language: str = "en"
    preferred_crops: Optional[List[str]] = None

class AIChatRequest(BaseModel):
    message: str
    conversation_id: Optional[str] = None
    project_id: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    language: str = "en"
    history: Optional[List[Dict[str, str]]] = None
    page_context: Optional[str] = None
    sensor_telemetry: Optional[Dict[str, Any]] = None
