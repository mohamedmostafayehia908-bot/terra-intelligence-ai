"""Geospatial processing engines for Terra Intelligence AI.

Provides raster multispectral index calculation, zonal statistics,
and vector polygon geodesic measurements.
"""

from app.geospatial.raster_processor import (
    calculate_ndvi,
    calculate_evi,
    calculate_ndwi,
    calculate_savi,
    calculate_ndre,
    compute_zonal_statistics,
    generate_synthetic_multispectral_sample,
)
from app.geospatial.vector_processor import (
    calculate_geodesic_polygon_area_ha,
    calculate_polygon_centroid,
    calculate_bounding_box,
    validate_geojson_polygon,
)

__all__ = [
    "calculate_ndvi",
    "calculate_evi",
    "calculate_ndwi",
    "calculate_savi",
    "calculate_ndre",
    "compute_zonal_statistics",
    "generate_synthetic_multispectral_sample",
    "calculate_geodesic_polygon_area_ha",
    "calculate_polygon_centroid",
    "calculate_bounding_box",
    "validate_geojson_polygon",
]
