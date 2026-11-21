import pytest
from app.geospatial.raster_processor import (
    calculate_ndvi,
    calculate_evi,
    calculate_ndwi,
    calculate_savi,
    calculate_ndre,
    compute_zonal_statistics,
)
from app.geospatial.vector_processor import (
    haversine_distance_meters,
    calculate_polygon_perimeter_meters,
    calculate_geodesic_polygon_area_ha,
    calculate_polygon_centroid,
    calculate_bounding_box,
    validate_geojson_polygon,
)


def test_ndvi_calculation():
    # Dense vegetation: NIR=0.7, Red=0.1 -> (0.6)/(0.8) = 0.75
    ndvi = calculate_ndvi(0.7, 0.1)
    assert ndvi == 0.75

    # Water / negative NDVI: NIR=0.05, Red=0.15 -> (-0.1)/(0.2) = -0.5
    ndvi_water = calculate_ndvi(0.05, 0.15)
    assert ndvi_water == -0.5

    # Zero division safety
    assert calculate_ndvi(0.0, 0.0) == 0.0


def test_evi_savi_ndwi():
    # EVI check
    evi = calculate_evi(nir=0.6, red=0.1, blue=0.05)
    assert 0.0 <= evi <= 1.0

    # NDWI check
    ndwi = calculate_ndwi(green=0.3, nir=0.1)
    assert ndwi == 0.5  # (0.3 - 0.1) / 0.4 = 0.5

    # SAVI check
    savi = calculate_savi(nir=0.5, red=0.2, l=0.5)
    assert savi > 0.0


def test_zonal_statistics():
    sample = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]
    stats = compute_zonal_statistics(sample)
    assert stats["count"] == 8
    assert stats["min"] == 0.1
    assert stats["max"] == 0.8
    assert stats["mean"] == pytest.approx(0.45, 0.01)
    assert "health_distribution" in stats


def test_vector_geodesic_calculations():
    # Square parcel in Cairo ~ 1km x 1km = 100 hectares
    # ~0.009 degrees latitude is roughly 1km
    lat0, lon0 = 30.0444, 31.2357
    coords = [
        (lat0, lon0),
        (lat0 + 0.009, lon0),
        (lat0 + 0.009, lon0 + 0.009),
        (lat0, lon0 + 0.009),
    ]

    area_ha = calculate_geodesic_polygon_area_ha(coords)
    assert 50.0 < area_ha < 150.0  # Approximates ~80-100 ha at this latitude

    perimeter = calculate_polygon_perimeter_meters(coords)
    assert 3000.0 < perimeter < 5000.0  # Approx ~3.8km perimeter

    centroid = calculate_polygon_centroid(coords)
    assert pytest.approx(centroid[0], 0.001) == lat0 + 0.0045
    assert pytest.approx(centroid[1], 0.001) == lon0 + 0.0045

    bbox = calculate_bounding_box(coords)
    assert bbox["min_lat"] == lat0
    assert bbox["max_lat"] == lat0 + 0.009


def test_geojson_polygon_validation():
    valid_geojson = {
        "type": "Polygon",
        "coordinates": [
            [
                [31.2357, 30.0444],
                [31.2357, 30.0544],
                [31.2457, 30.0544],
                [31.2457, 30.0444],
                [31.2357, 30.0444],
            ]
        ]
    }
    is_valid, msg, coords = validate_geojson_polygon(valid_geojson)
    assert is_valid is True
    assert len(coords) == 5

    # Invalid geometry type
    is_valid, msg, _ = validate_geojson_polygon({"type": "Point", "coordinates": [0, 0]})
    assert is_valid is False
