from sqlalchemy import Column, String, Float, ForeignKey, JSON
from app.core.database import Base
from app.models.base import TimestampMixin, UUIDMixin

class WaterAnalysis(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "water_analyses"

    project_id = Column(String(36), ForeignKey("projects.id", ondelete="CASCADE"), nullable=True, index=True)
    location_id = Column(String(36), ForeignKey("locations.id", ondelete="CASCADE"), nullable=False, index=True)

    annual_precipitation_mm = Column(Float, nullable=False)
    annual_et0_mm = Column(Float, nullable=False)
    water_stress_index = Column(Float, nullable=False) # 0 to 4 scale
    water_stress_level = Column(String(50), nullable=False) # Low, Medium, High, Extreme
    monthly_balance = Column(JSON, nullable=False)
    drought_indicators = Column(JSON, nullable=True)
    recommendations = Column(JSON, nullable=True)
    status = Column(String(50), default="completed", nullable=False)
