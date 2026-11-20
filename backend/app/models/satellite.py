from sqlalchemy import Column, String, Float, ForeignKey, JSON, DateTime
from app.core.database import Base
from app.models.base import TimestampMixin, UUIDMixin

class SatelliteObservation(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "satellite_observations"

    location_id = Column(String(36), ForeignKey("locations.id", ondelete="CASCADE"), nullable=False, index=True)
    source = Column(String(100), default="Sentinel-2 L2A / NASA Earthdata", nullable=False)
    acquisition_date = Column(DateTime, nullable=True)
    ndvi_mean = Column(Float, nullable=True)
    evi_mean = Column(Float, nullable=True)
    cloud_cover_pct = Column(Float, nullable=True)
    resolution_m = Column(Float, default=10.0, nullable=False)
    metadata_json = Column(JSON, nullable=True)
    status = Column(String(50), default="available", nullable=False)
