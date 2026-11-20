from sqlalchemy import Column, String, Boolean, ForeignKey, JSON
from sqlalchemy.orm import relationship
from app.core.database import Base
from app.models.base import TimestampMixin, UUIDMixin

class Notification(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "notifications"

    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    title = Column(String(255), nullable=False)
    message = Column(String(1000), nullable=False)
    type = Column(String(50), default="info", nullable=False) # info, alert, report, completion
    is_read = Column(Boolean, default=False, nullable=False)
    link = Column(String(255), nullable=True)
    metadata_json = Column(JSON, nullable=True)

    user = relationship("User", back_populates="notifications")
