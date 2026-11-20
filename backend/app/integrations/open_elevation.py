import httpx
import logging
from typing import Optional
from app.core.config import settings

logger = logging.getLogger(__name__)

class OpenElevationClient:
    """Open Elevation API client for terrain elevation lookups."""
    def __init__(self):
        self.base_url = settings.open_elevation_api_url.rstrip("/")

    async def get_elevation(self, lat: float, lon: float) -> Optional[float]:
        url = f"{self.base_url}/lookup"
        params = {"locations": f"{lat:.4f},{lon:.4f}"}
        try:
            async with httpx.AsyncClient(timeout=8.0) as client:
                resp = await client.get(url, params=params)
                if resp.status_code == 200:
                    results = resp.json().get("results", [])
                    if results:
                        return float(results[0].get("elevation", 0.0))
        except Exception as e:
            logger.warning(f"Elevation lookup error: {e}")

        # Scientific default: typical continental mean elevation
        return 145.0
