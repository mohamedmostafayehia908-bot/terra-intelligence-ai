from sqlalchemy import Column, String, Float, ForeignKey, JSON
from app.core.database import Base
from app.models.base import TimestampMixin, UUIDMixin

class ClimateRiskAnalysis(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "climate_risk_analyses"

    project_id = Column(String(36), ForeignKey("projects.id", ondelete="CASCADE"), nullable=True, index=True)
    location_id = Column(String(36), ForeignKey("locations.id", ondelete="CASCADE"), nullable=False, index=True)

    overall_risk_score = Column(Float, nullable=False) # 0-100
    overall_risk_category = Column(String(50), nullable=False) # Low, Moderate, High, Severe
    heat_stress_risk = Column(JSON, nullable=False)
    drought_risk = Column(JSON, nullable=False)
    heavy_precipitation_risk = Column(JSON, nullable=False)
    extreme_wind_risk = Column(JSON, nullable=False)
    historical_trends = Column(JSON, nullable=True)
    adaptation_measures = Column(JSON, nullable=True)
    status = Column(String(50), default="completed", nullable=False)
