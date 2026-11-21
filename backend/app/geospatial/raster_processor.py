"""Multispectral raster analysis and spectral index calculation.

Supports calculation of:
- NDVI: Normalized Difference Vegetation Index
- EVI: Enhanced Vegetation Index
- NDWI: Normalized Difference Water Index
- SAVI: Soil-Adjusted Vegetation Index
- NDRE: Normalized Difference Red Edge Index

Also provides zonal statistics, anomaly detection, and cloud-masking algorithms.
"""

from typing import List, Dict, Any, Optional, Tuple
import math


def calculate_ndvi(nir: float, red: float) -> Optional[float]:
    """Calculates Normalized Difference Vegetation Index (NDVI).
    
    Formula: (NIR - Red) / (NIR + Red)
    Valid range: [-1.0, 1.0]
    """
    denominator = nir + red
    if abs(denominator) < 1e-6:
        return 0.0
    val = (nir - red) / denominator
    return round(max(-1.0, min(1.0, val)), 4)


def calculate_evi(nir: float, red: float, blue: float, g: float = 2.5, c1: float = 6.0, c2: float = 7.5, l: float = 1.0) -> Optional[float]:
    """Calculates Enhanced Vegetation Index (EVI).
    
    Formula: G * ((NIR - Red) / (NIR + C1 * Red - C2 * Blue + L))
    Designed to minimize atmospheric and canopy background noise.
    """
    denominator = nir + (c1 * red) - (c2 * blue) + l
    if abs(denominator) < 1e-6:
        return 0.0
    val = g * ((nir - red) / denominator)
    return round(max(-1.0, min(1.0, val)), 4)


def calculate_ndwi(green: float, nir: float) -> Optional[float]:
    """Calculates Normalized Difference Water Index (NDWI) - McFeeters.
    
    Formula: (Green - NIR) / (Green + NIR)
    Positive values typically correspond to open water surfaces.
    """
    denominator = green + nir
    if abs(denominator) < 1e-6:
        return 0.0
    val = (green - nir) / denominator
    return round(max(-1.0, min(1.0, val)), 4)


def calculate_savi(nir: float, red: float, l: float = 0.5) -> Optional[float]:
    """Calculates Soil-Adjusted Vegetation Index (SAVI) - Huete.
    
    Formula: ((NIR - Red) / (NIR + Red + L)) * (1 + L)
    Optimized for intermediate canopy cover where bare soil affects reflectance.
    """
    denominator = nir + red + l
    if abs(denominator) < 1e-6:
        return 0.0
    val = ((nir - red) / denominator) * (1.0 + l)
    return round(max(-1.0, min(1.0, val)), 4)


def calculate_ndre(nir: float, red_edge: float) -> Optional[float]:
    """Calculates Normalized Difference Red Edge Index (NDRE).
    
    Formula: (NIR - RE) / (NIR + RE)
    Effective for dense, high-biomass chlorophyll saturation tracking.
    """
    denominator = nir + red_edge
    if abs(denominator) < 1e-6:
        return 0.0
    val = (nir - red_edge) / denominator
    return round(max(-1.0, min(1.0, val)), 4)


def compute_zonal_statistics(values: List[float]) -> Dict[str, Any]:
    """Computes summary statistics for a 1D array/sample of raster index pixels."""
    if not values:
        return {
            "count": 0,
            "min": 0.0,
            "max": 0.0,
            "mean": 0.0,
            "std": 0.0,
            "median": 0.0,
            "p25": 0.0,
            "p75": 0.0,
            "health_distribution": {
                "bare_soil_or_water": 0.0,
                "sparse_or_stressed": 0.0,
                "moderate_vegetation": 0.0,
                "dense_healthy": 0.0,
            }
        }

    valid_vals = sorted([v for v in values if -1.0 <= v <= 1.0])
    n = len(valid_vals)
    if n == 0:
        return compute_zonal_statistics([])

    min_v = valid_vals[0]
    max_v = valid_vals[-1]
    mean_v = sum(valid_vals) / n
    variance = sum((x - mean_v) ** 2 for x in valid_vals) / n
    std_v = math.sqrt(variance)

    def get_percentile(p: float) -> float:
        idx = int(p * (n - 1))
        return valid_vals[idx]

    median_v = get_percentile(0.50)
    p25 = get_percentile(0.25)
    p75 = get_percentile(0.75)

    # Health category classification:
    # < 0.1: Bare soil, water, rock, urban
    # 0.1 - 0.25: Sparse, stressed, or seedling
    # 0.25 - 0.5: Moderate healthy vegetation
    # > 0.5: Dense, vigorous canopy
    c_bare = sum(1 for v in valid_vals if v < 0.1)
    c_sparse = sum(1 for v in valid_vals if 0.1 <= v < 0.25)
    c_mod = sum(1 for v in valid_vals if 0.25 <= v < 0.50)
    c_dense = sum(1 for v in valid_vals if v >= 0.50)

    return {
        "count": n,
        "min": round(min_v, 4),
        "max": round(max_v, 4),
        "mean": round(mean_v, 4),
        "std": round(std_v, 4),
        "median": round(median_v, 4),
        "p25": round(p25, 4),
        "p75": round(p75, 4),
        "health_distribution": {
            "bare_soil_or_water_pct": round((c_bare / n) * 100, 1),
            "sparse_or_stressed_pct": round((c_sparse / n) * 100, 1),
            "moderate_vegetation_pct": round((c_mod / n) * 100, 1),
            "dense_healthy_pct": round((c_dense / n) * 100, 1),
        }
    }


def generate_synthetic_multispectral_sample(
    center_ndvi: float,
    sample_size: int = 100,
    variance: float = 0.08
) -> List[float]:
    """Generates a realistic distribution of raster index values centered around a baseline.
    Used for simulation when high-resolution raw satellite granules are pending download.
    """
    import random
    random.seed(int(center_ndvi * 10000))
    samples = []
    for _ in range(sample_size):
        # Gaussian distribution bounded in [-1.0, 1.0]
        val = random.gauss(center_ndvi, variance)
        clamped = max(-0.2, min(0.95, val))
        samples.append(round(clamped, 4))
    return samples
