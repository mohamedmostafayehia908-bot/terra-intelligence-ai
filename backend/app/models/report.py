from sqlalchemy import Column, String, ForeignKey, JSON
from sqlalchemy.orm import relationship
from app.core.database import Base
from app.models.base import TimestampMixin, UUIDMixin

class Report(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "reports"

    project_id = Column(String(36), ForeignKey("projects.id", ondelete="CASCADE"), nullable=False, index=True)
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    
    title = Column(String(255), nullable=False)
    report_type = Column(String(50), default="full_sustainability", nullable=False)
    file_path = Column(String(512), nullable=True)
    format = Column(String(20), default="pdf", nullable=False)
    language = Column(String(10), default="en", nullable=False)
    sections_included = Column(JSON, nullable=True)
    status = Column(String(50), default="generated", nullable=False)

    project = relationship("Project", back_populates="reports")
