from sqlalchemy import Column, String, Float, ForeignKey, JSON
from app.core.database import Base
from app.models.base import TimestampMixin, UUIDMixin

class PlantHealthAnalysis(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "plant_health_analyses"

    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    project_id = Column(String(36), ForeignKey("projects.id", ondelete="CASCADE"), nullable=True, index=True)
    
    image_filename = Column(String(255), nullable=False)
    image_path = Column(String(512), nullable=False)
    condition_detected = Column(String(100), nullable=False)
    confidence_score = Column(Float, nullable=False)
    symptoms = Column(JSON, nullable=True)
    possible_causes = Column(JSON, nullable=True)
    management_recommendations = Column(JSON, nullable=True)
    scientific_disclaimer = Column(String(512), nullable=False)
    model_version = Column(String(50), default="terra-vision-v1", nullable=False)
    status = Column(String(50), default="completed", nullable=False)
