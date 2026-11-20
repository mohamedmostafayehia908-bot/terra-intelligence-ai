from sqlalchemy import Column, String, DateTime, JSON
from app.core.database import Base
from app.models.base import TimestampMixin, UUIDMixin

class DataSource(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "data_sources"

    name = Column(String(100), unique=True, nullable=False)
    provider = Column(String(150), nullable=False)
    url = Column(String(255), nullable=False)
    license = Column(String(100), nullable=False)
    coverage = Column(String(100), default="Global", nullable=False)
    resolution = Column(String(100), nullable=True)
    last_checked = Column(DateTime, nullable=True)
    metadata_json = Column(JSON, nullable=True)
