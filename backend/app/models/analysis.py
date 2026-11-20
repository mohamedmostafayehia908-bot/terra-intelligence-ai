from sqlalchemy import Column, String, Float, ForeignKey, JSON
from app.core.database import Base
from app.models.base import TimestampMixin, UUIDMixin

class EnvironmentalAnalysis(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "environmental_analyses"

    project_id = Column(String(36), ForeignKey("projects.id", ondelete="CASCADE"), nullable=True, index=True)
    location_id = Column(String(36), ForeignKey("locations.id", ondelete="CASCADE"), nullable=False, index=True)
    
    temperature_data = Column(JSON, nullable=False)
    precipitation_data = Column(JSON, nullable=False)
    solar_radiation_data = Column(JSON, nullable=False)
    wind_data = Column(JSON, nullable=False)
    soil_data = Column(JSON, nullable=True)
    vegetation_data = Column(JSON, nullable=True)
    
    environmental_score = Column(Float, nullable=False)
    climate_classification = Column(String(50), nullable=True)
    data_quality_info = Column(JSON, nullable=True)
    data_sources = Column(JSON, nullable=True)
    status = Column(String(50), default="completed", nullable=False)

class EnergyAnalysis(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "energy_analyses"

    project_id = Column(String(36), ForeignKey("projects.id", ondelete="CASCADE"), nullable=True, index=True)
    location_id = Column(String(36), ForeignKey("locations.id", ondelete="CASCADE"), nullable=False, index=True)
    
    solar_potential = Column(JSON, nullable=False)
    wind_potential = Column(JSON, nullable=False)
    hybrid_analysis = Column(JSON, nullable=True)
    recommendations = Column(JSON, nullable=True)
    user_inputs = Column(JSON, nullable=True)
    status = Column(String(50), default="completed", nullable=False)

class AgriculturalAnalysis(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "agricultural_analyses"

    project_id = Column(String(36), ForeignKey("projects.id", ondelete="CASCADE"), nullable=True, index=True)
    location_id = Column(String(36), ForeignKey("locations.id", ondelete="CASCADE"), nullable=False, index=True)
    
    crop_suitability = Column(JSON, nullable=False)
    recommended_crops = Column(JSON, nullable=False)
    soil_analysis = Column(JSON, nullable=True)
    climate_suitability = Column(JSON, nullable=True)
    user_inputs = Column(JSON, nullable=True)
    status = Column(String(50), default="completed", nullable=False)
