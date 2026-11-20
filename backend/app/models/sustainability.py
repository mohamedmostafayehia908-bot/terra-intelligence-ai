from sqlalchemy import Column, String, Float, ForeignKey, JSON
from sqlalchemy.orm import relationship
from app.core.database import Base
from app.models.base import TimestampMixin, UUIDMixin

class SustainabilityPlan(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "sustainability_plans"

    project_id = Column(String(36), ForeignKey("projects.id", ondelete="CASCADE"), nullable=False, index=True)
    location_id = Column(String(36), ForeignKey("locations.id", ondelete="CASCADE"), nullable=False, index=True)
    
    title = Column(String(255), nullable=False)
    summary = Column(String(1000), nullable=True)
    sustainability_index = Column(Float, nullable=False) # 0 - 100
    
    energy_plan = Column(JSON, nullable=False)
    agricultural_plan = Column(JSON, nullable=False)
    water_plan = Column(JSON, nullable=False)
    carbon_reduction_plan = Column(JSON, nullable=False)
    implementation_stages = Column(JSON, nullable=False)
    risk_mitigation = Column(JSON, nullable=True)
    assumptions = Column(JSON, nullable=True)
    
    project = relationship("Project", back_populates="plans")
    scenarios = relationship("Scenario", back_populates="plan", cascade="all, delete-orphan")

class Scenario(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "scenarios"

    plan_id = Column(String(36), ForeignKey("sustainability_plans.id", ondelete="CASCADE"), nullable=False, index=True)
    name = Column(String(150), nullable=False)
    scenario_type = Column(String(100), nullable=False) # baseline, aggressive_solar, high_efficiency_irrigation, etc.
    parameters = Column(JSON, nullable=False)
    simulation_results = Column(JSON, nullable=False)
    is_recommended = Column(String(10), default="false", nullable=False)

    plan = relationship("SustainabilityPlan", back_populates="scenarios")
