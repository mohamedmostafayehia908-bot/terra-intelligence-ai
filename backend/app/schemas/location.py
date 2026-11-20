from typing import Optional, Dict, Any, List
from pydantic import BaseModel, Field

class CoordinateInput(BaseModel):
    latitude: float = Field(..., ge=-90.0, le=90.0)
    longitude: float = Field(..., ge=-180.0, le=180.0)

class GeocodeQuery(BaseModel):
    query: str

class LocationCreate(BaseModel):
    name: str
    latitude: float
    longitude: float
    country: Optional[str] = None
    region: Optional[str] = None
    elevation: Optional[float] = None

class LocationCompareRequest(BaseModel):
    coordinates: List[CoordinateInput]

class PolygonAnalysisRequest(BaseModel):
    name: Optional[str] = "Selected Land Parcel"
    polygon_geojson: Dict[str, Any]
