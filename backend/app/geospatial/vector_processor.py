"""Vector geometry and geospatial measurements engine.

Provides:
- Geodesic polygon area calculation (WGS84 ellipsoidal approximation)
- Closed polygon perimeter calculation using great-circle distance
- Polygon centroid and bounding box computation
- GeoJSON format validation and normalization
"""

from typing import List, Dict, Any, Optional, Tuple
import math

EARTH_RADIUS_METERS = 6378137.0  # WGS84 equatorial radius


def haversine_distance_meters(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Calculates the great-circle distance between two points on Earth in meters."""
    phi1 = math.radians(lat1)
    phi2 = math.radians(lat2)
    delta_phi = math.radians(lat2 - lat1)
    delta_lambda = math.radians(lon2 - lon1)

    a = (math.sin(delta_phi / 2.0) ** 2 +
         math.cos(phi1) * math.cos(phi2) * math.sin(delta_lambda / 2.0) ** 2)
    c = 2.0 * math.atan2(math.sqrt(a), math.sqrt(1.0 - a))

    return EARTH_RADIUS_METERS * c


def calculate_polygon_perimeter_meters(coordinates: List[Tuple[float, float]]) -> float:
    """Calculates the total perimeter of a polygon ring in meters.
    Input coordinates are list of (latitude, longitude) or (longitude, latitude).
    By convention: (lat, lon).
    """
    if len(coordinates) < 3:
        return 0.0

    total_dist = 0.0
    for i in range(len(coordinates) - 1):
        p1 = coordinates[i]
        p2 = coordinates[i + 1]
        total_dist += haversine_distance_meters(p1[0], p1[1], p2[0], p2[1])

    # If not explicitly closed, close it to first point
    if coordinates[0] != coordinates[-1]:
        p1 = coordinates[-1]
        p2 = coordinates[0]
        total_dist += haversine_distance_meters(p1[0], p1[1], p2[0], p2[1])

    return round(total_dist, 2)


def calculate_geodesic_polygon_area_ha(coordinates: List[Tuple[float, float]]) -> float:
    """Calculates spherical polygon area in hectares using Girard's theorem / spherical trapezoids.
    
    Coordinates should be [(lat, lon), ...]
    1 hectare = 10,000 square meters.
    """
    if len(coordinates) < 3:
        return 0.0

    # Ensure list is closed
    ring = list(coordinates)
    if ring[0] != ring[-1]:
        ring.append(ring[0])

    area = 0.0
    for i in range(len(ring) - 1):
        lat1 = math.radians(ring[i][0])
        lat2 = math.radians(ring[i + 1][0])
        lon1 = math.radians(ring[i][1])
        lon2 = math.radians(ring[i + 1][1])

        area += (lon2 - lon1) * (2.0 + math.sin(lat1) + math.sin(lat2))

    area = abs(area * (EARTH_RADIUS_METERS ** 2) / 2.0)
    # Convert square meters to hectares
    hectares = area / 10000.0
    return round(hectares, 3)


def calculate_polygon_centroid(coordinates: List[Tuple[float, float]]) -> Tuple[float, float]:
    """Calculates the geographic centroid of a polygon coordinate sequence (lat, lon)."""
    if not coordinates:
        return (0.0, 0.0)

    # Simple geometric mean for typical parcels
    lats = [c[0] for c in coordinates]
    lons = [c[1] for c in coordinates]

    centroid_lat = sum(lats) / len(lats)
    centroid_lon = sum(lons) / len(lons)

    return (round(centroid_lat, 6), round(centroid_lon, 6))


def calculate_bounding_box(coordinates: List[Tuple[float, float]]) -> Dict[str, float]:
    """Computes minimum bounding box (envelope) for coordinates."""
    if not coordinates:
        return {"min_lat": 0.0, "max_lat": 0.0, "min_lon": 0.0, "max_lon": 0.0}

    lats = [c[0] for c in coordinates]
    lons = [c[1] for c in coordinates]

    return {
        "min_lat": round(min(lats), 6),
        "max_lat": round(max(lats), 6),
        "min_lon": round(min(lons), 6),
        "max_lon": round(max(lons), 6),
    }


def validate_geojson_polygon(geojson: Dict[str, Any]) -> Tuple[bool, str, Optional[List[Tuple[float, float]]]]:
    """Validates GeoJSON Polygon or Feature containing a Polygon.
    
    Returns:
        (is_valid, message, extracted_coordinates_as_lat_lon)
    """
    if not isinstance(geojson, dict):
        return False, "Invalid GeoJSON: must be a JSON object", None

    geom = geojson
    if geojson.get("type") == "Feature":
        geom = geojson.get("geometry", {})

    geom_type = geom.get("type")
    if geom_type != "Polygon":
        return False, f"Expected Polygon geometry, got '{geom_type}'", None

    coordinates = geom.get("coordinates")
    if not coordinates or not isinstance(coordinates, list) or len(coordinates) == 0:
        return False, "Missing or empty coordinates in Polygon", None

    outer_ring = coordinates[0]
    if len(outer_ring) < 4:
        return False, "Polygon outer ring must contain at least 4 coordinate positions (including closing vertex)", None

    lat_lon_coords = []
    for pt in outer_ring:
        if not isinstance(pt, (list, tuple)) or len(pt) < 2:
            return False, "Each coordinate must be [lon, lat] pair", None
        lon, lat = pt[0], pt[1]
        if not (-90.0 <= lat <= 90.0 and -180.0 <= lon <= 180.0):
            return False, f"Coordinate bounds out of range: lat={lat}, lon={lon}", None
        lat_lon_coords.append((lat, lon))

    return True, "Valid GeoJSON Polygon", lat_lon_coords
