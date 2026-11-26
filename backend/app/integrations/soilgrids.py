import asyncio
import httpx
import logging
import time
from typing import Dict, Any, Optional, Tuple
from app.core.config import settings

logger = logging.getLogger(__name__)

_SOIL_CACHE: Dict[Tuple[float, float], Tuple[float, Dict[str, Any]]] = {}
_CACHE_TTL_SECONDS = 3600


def _classify_texture(clay: float, sand: float, silt: float) -> str:
    if clay >= 40:
        return "Clay"
    if sand >= 70:
        return "Sandy" if clay < 15 else "Sandy Clay Loam"
    if silt >= 50 and clay < 27:
        return "Silt Loam"
    if clay >= 27:
        return "Clay Loam"
    if sand >= 45 and clay < 20:
        return "Sandy Loam"
    return "Loam"


class SoilGridsClient:
    """
    Client for ISRIC SoilGrids global soil information system.
    Provides soil organic carbon, pH in H2O, sand, silt, and clay fractions.
    """

    def __init__(self):
        self.base_url = settings.soilgrids_api_url.rstrip("/")

    async def get_soil_properties(self, lat: float, lon: float) -> Dict[str, Any]:
        cache_key = (round(lat, 2), round(lon, 2))
        cached = _SOIL_CACHE.get(cache_key)
        if cached and (time.time() - cached[0]) < _CACHE_TTL_SECONDS:
            return cached[1]

        url = f"{self.base_url}/soilgrids/v2.0/properties/query"
        params = {
            "lon": round(lon, 4),
            "lat": round(lat, 4),
            "property": ["phh2o", "clay", "sand", "silt", "soc"],
            "depth": ["0-5cm", "15-30cm"],
            "value": "mean",
        }

        last_error: Optional[str] = None
        for attempt in range(2):
            try:
                async with httpx.AsyncClient(timeout=15.0, follow_redirects=True) as client:
                    resp = await client.get(url, params=params, headers={"Accept": "application/json"})
                    if resp.status_code == 200:
                        data = resp.json()
                        layers = data.get("properties", {}).get("layers", [])
                        parsed = self._parse_layers(layers)
                        result = {
                            "source": "ISRIC SoilGrids 250m Global Database",
                            "data_quality": "Observed / Machine Learning Spatial Prediction",
                            "data_available": True,
                            "is_fallback": False,
                            "status": "available",
                            "http_status": resp.status_code,
                            **parsed,
                            "properties": data.get("properties", {}),
                            "success": True,
                        }
                        _SOIL_CACHE[cache_key] = (time.time(), result)
                        return result
                    else:
                        last_error = f"HTTP {resp.status_code}: {resp.text[:150]}"
                        logger.warning(f"SoilGrids API attempt {attempt + 1} returned {last_error}")
            except Exception as e:
                last_error = f"{type(e).__name__}: {str(e) or 'Request timeout/connection error'}"
                logger.warning(f"SoilGrids attempt {attempt + 1} error: {last_error}")

            if attempt == 0:
                await asyncio.sleep(0.5)

        return {
            "source": "ISRIC SoilGrids (Unavailable — Reference Baseline Used)",
            "data_quality": "External SoilGrids API Unavailable (Fallback Reference)",
            "data_available": False,
            "is_fallback": True,
            "status": "unavailable",
            "error_detail": last_error,
            "soil_ph": 6.8,
            "texture_class": "Sandy Loam (Estimated)",
            "clay_pct": 18.0,
            "sand_pct": 52.0,
            "silt_pct": 30.0,
            "organic_carbon_g_kg": 14.5,
            "drainage_class": "Well Drained",
            "success": False,
        }

    def _parse_layers(self, layers: list) -> Dict[str, Any]:
        values: Dict[str, float] = {}
        for layer in layers:
            name = layer.get("name")
            depths = layer.get("depths", [])
            if depths:
                mean_val = depths[0].get("values", {}).get("mean")
                if mean_val is not None:
                    values[name] = float(mean_val)

        # ISRIC units: phh2o in pH*10, clay/sand/silt in g/kg (divide by 10 for %), soc in dg/kg (divide by 10 for g/kg)
        ph = round(values["phh2o"] / 10.0, 2) if "phh2o" in values else 6.8
        clay = round(values["clay"] / 10.0, 1) if "clay" in values else 18.0
        sand = round(values["sand"] / 10.0, 1) if "sand" in values else 52.0
        silt = round(values["silt"] / 10.0, 1) if "silt" in values else 30.0
        soc = round(values["soc"] / 10.0, 1) if "soc" in values else 14.5
        texture = _classify_texture(clay, sand, silt)
        drainage = "Excessively Drained" if sand > 70 else ("Poorly Drained" if clay > 40 else "Well Drained")

        return {
            "soil_ph": ph,
            "clay_pct": clay,
            "sand_pct": sand,
            "silt_pct": silt,
            "organic_carbon_g_kg": soc,
            "texture_class": texture,
            "drainage_class": drainage,
        }
