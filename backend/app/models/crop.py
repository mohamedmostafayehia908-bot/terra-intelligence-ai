from sqlalchemy import Column, String, Float, Integer, JSON
from app.core.database import Base
from app.models.base import TimestampMixin, UUIDMixin

class Crop(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "crops"

    name = Column(String(100), unique=True, index=True, nullable=False)
    scientific_name = Column(String(150), nullable=False)
    family = Column(String(100), nullable=True)
    category = Column(String(50), nullable=False) # Cereal, Legume, Fruit, Vegetable, Cash Crop, Oilseed
    
    # Thermal limits (°C)
    temp_min = Column(Float, nullable=False)
    temp_optimal_min = Column(Float, nullable=False)
    temp_optimal_max = Column(Float, nullable=False)
    temp_max = Column(Float, nullable=False)
    
    # Water limits (mm/season)
    water_min_mm = Column(Float, nullable=False)
    water_optimal_min_mm = Column(Float, nullable=False)
    water_optimal_max_mm = Column(Float, nullable=False)
    water_max_mm = Column(Float, nullable=False)
    
    # Soil pH
    soil_ph_min = Column(Float, default=5.5, nullable=False)
    soil_ph_max = Column(Float, default=7.5, nullable=False)
    
    # Growth cycle
    growing_days_min = Column(Integer, nullable=False)
    growing_days_max = Column(Integer, nullable=False)
    
    # Crop coefficient Kc for FAO-56 Penman-Monteith
    kc_initial = Column(Float, default=0.3, nullable=False)
    kc_mid = Column(Float, default=1.1, nullable=False)
    kc_end = Column(Float, default=0.5, nullable=False)

    description = Column(String(512), nullable=True)
    suitable_regions = Column(JSON, nullable=True)
    fao_reference_id = Column(String(50), nullable=True)
