from sqlalchemy import Column, String, Text, Boolean, ForeignKey, JSON
from sqlalchemy.orm import relationship
from app.core.database import Base
from app.models.base import TimestampMixin, UUIDMixin

class Project(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "projects"

    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    name = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    status = Column(String(50), default="active", nullable=False)
    is_public = Column(Boolean, default=False, nullable=False)
    metadata_json = Column(JSON, nullable=True)

    user = relationship("User", back_populates="projects")
    locations = relationship("ProjectLocation", back_populates="project", cascade="all, delete-orphan")
    plans = relationship("SustainabilityPlan", back_populates="project", cascade="all, delete-orphan")
    reports = relationship("Report", back_populates="project", cascade="all, delete-orphan")

class ProjectLocation(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "project_locations"

    project_id = Column(String(36), ForeignKey("projects.id", ondelete="CASCADE"), nullable=False, index=True)
    location_id = Column(String(36), ForeignKey("locations.id", ondelete="CASCADE"), nullable=False, index=True)
    is_primary = Column(Boolean, default=True, nullable=False)

    project = relationship("Project", back_populates="locations")
