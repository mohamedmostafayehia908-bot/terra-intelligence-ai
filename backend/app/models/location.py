from sqlalchemy import Column, String, Float, Text, JSON
from app.core.database import Base
from app.models.base import TimestampMixin, UUIDMixin

class Location(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "locations"

    name = Column(String(255), index=True, nullable=False)
    country = Column(String(100), index=True, nullable=True)
    region = Column(String(100), nullable=True)
    latitude = Column(Float, index=True, nullable=False)
    longitude = Column(Float, index=True, nullable=False)
    elevation = Column(Float, nullable=True)
    climate_zone = Column(String(50), nullable=True)
    timezone = Column(String(50), nullable=True)
    land_area_km2 = Column(Float, nullable=True)
    metadata_json = Column(JSON, nullable=True)

class GeographicArea(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "geographic_areas"

    name = Column(String(255), nullable=False)
    location_id = Column(String(36), nullable=True)
    area_km2 = Column(Float, nullable=False)
    perimeter_km = Column(Float, nullable=True)
    polygon_geojson = Column(JSON, nullable=False)
    elevation_stats = Column(JSON, nullable=True)
    slope_stats = Column(JSON, nullable=True)
