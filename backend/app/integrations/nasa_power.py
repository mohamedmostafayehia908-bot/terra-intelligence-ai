import asyncio
import httpx
import logging
import time
from typing import Dict, Any, List, Optional, Tuple
from app.core.config import settings

logger = logging.getLogger(__name__)

# Simple in-memory cache: {(round_lat, round_lon, params_key): (timestamp, data)}
_NASA_CACHE: Dict[Tuple[float, float, str], Tuple[float, Dict[str, Any]]] = {}
_CACHE_TTL_SECONDS = 3600


class NASAPowerClient:
    """
    Client for NASA Prediction Of Worldwide Energy Resources (POWER) API.
    Provides solar and meteorological datasets derived from NASA satellite and modeling efforts.
    Endpoint: https://power.larc.nasa.gov/api
    """

    def __init__(self):
        self.base_url = settings.nasa_power_api_url.rstrip("/")

    async def get_climatology(self, lat: float, lon: float, parameters: Optional[List[str]] = None) -> Dict[str, Any]:
        if parameters is None:
            parameters = ["ALLSKY_SFC_SW_DWN", "WS10M", "T2M", "T2M_MAX", "T2M_MIN", "PRECTOTCORR", "RH2M"]

        cache_key = (round(lat, 2), round(lon, 2), ",".join(sorted(parameters)))
        cached = _NASA_CACHE.get(cache_key)
        if cached and (time.time() - cached[0]) < _CACHE_TTL_SECONDS:
            return cached[1]

        url = f"{self.base_url}/temporal/climatology/point"
        params = {
            "parameters": ",".join(parameters),
            "community": "RE",
            "longitude": f"{lon:.4f}",
            "latitude": f"{lat:.4f}",
            "format": "JSON",
        }

        last_error = None
        for attempt in range(2):
            try:
                async with httpx.AsyncClient(timeout=25.0, follow_redirects=True) as client:
                    resp = await client.get(url, params=params, headers={"Accept": "application/json"})
                    if resp.status_code == 200:
                        data = resp.json()
                        parameter_data = data.get("properties", {}).get("parameter", {})
                        if parameter_data:
                            result = {
                                "source": "NASA POWER Climatology API (RE Community)",
                                "data_quality": "Observed Satellite / Model Reanalysis (30-year average)",
                                "data_available": True,
                                "is_fallback": False,
                                "http_status": resp.status_code,
                                "parameters": parameter_data,
                                "success": True,
                            }
                            _NASA_CACHE[cache_key] = (time.time(), result)
                            return result
                        last_error = "Empty parameter payload from NASA POWER"
                    else:
                        last_error = f"HTTP {resp.status_code}: {resp.text[:150]}"
                        logger.warning(f"NASA POWER API attempt {attempt + 1} returned {last_error}")
            except Exception as e:
                last_error = f"{type(e).__name__}: {e}"
                logger.warning(f"NASA POWER API attempt {attempt + 1} failed: {last_error}")

            if attempt == 0:
                await asyncio.sleep(0.8)

        return self._generate_scientific_estimate(lat, lon, parameters, last_error)

    def _generate_scientific_estimate(
        self, lat: float, lon: float, parameters: List[str], error_detail: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Physics-based solar and meteorological approximation if NASA API is temporarily slow or unreachable.
        Explicitly marked as 'Model-Generated Estimate (Offline Fallback)' with data_available=False.
        """
        import math
        abs_lat = abs(lat)
        base_solar = max(2.5, 6.2 - (abs_lat / 90.0) * 3.5)
        base_temp = 28.0 - (abs_lat / 90.0) * 42.0

        monthly_solar = {}
        monthly_temp = {}
        monthly_temp_max = {}
        monthly_temp_min = {}
        monthly_wind = {}
        monthly_precip = {}
        monthly_rh = {}

        months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]
        for i, m in enumerate(months):
            phase = i / 12.0 * 2.0 * math.pi
            hemisphere_factor = 1.0 if lat >= 0 else -1.0
            season_var = math.sin(phase - (math.pi / 2.0) * hemisphere_factor)

            t_mean = round(base_temp + season_var * 9.0, 1)
            monthly_solar[m] = round(max(1.0, base_solar + season_var * 1.8), 2)
            monthly_temp[m] = t_mean
            monthly_temp_max[m] = round(t_mean + 6.5, 1)
            monthly_temp_min[m] = round(t_mean - 6.0, 1)
            monthly_wind[m] = round(4.2 + math.cos(phase) * 1.1, 2)
            monthly_precip[m] = round(max(0.2, 2.5 + math.sin(phase * 2) * 1.5), 2)
            monthly_rh[m] = round(min(90.0, max(30.0, 65.0 - season_var * 15.0)), 1)

        monthly_solar["ANN"] = round(sum(monthly_solar.values()) / 12.0, 2)
        monthly_temp["ANN"] = round(sum(monthly_temp.values()) / 12.0, 1)
        monthly_temp_max["ANN"] = round(max(monthly_temp_max.values()), 1)
        monthly_temp_min["ANN"] = round(min(monthly_temp_min.values()), 1)
        monthly_wind["ANN"] = round(sum(monthly_wind.values()) / 12.0, 2)
        monthly_precip["ANN"] = round(sum(monthly_precip.values()) / 12.0, 2)
        monthly_rh["ANN"] = round(sum(monthly_rh.values()) / 12.0, 1)

        return {
            "source": "NASA POWER Reference Climatological Baseline Model",
            "data_quality": "Model-Generated Estimate (NASA POWER API Unavailable)",
            "data_available": False,
            "is_fallback": True,
            "error_detail": error_detail,
            "parameters": {
                "ALLSKY_SFC_SW_DWN": monthly_solar,
                "WS10M": monthly_wind,
                "T2M": monthly_temp,
                "T2M_MAX": monthly_temp_max,
                "T2M_MIN": monthly_temp_min,
                "PRECTOTCORR": monthly_precip,
                "RH2M": monthly_rh,
            },
            "success": False,
        }
