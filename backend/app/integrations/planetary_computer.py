import asyncio
import httpx
import logging
from urllib.parse import quote
from datetime import datetime, timezone, timedelta
from typing import Dict, Any, List, Optional

logger = logging.getLogger(__name__)

STAC_SEARCH_URL = "https://planetarycomputer.microsoft.com/api/stac/v1/search"
DATA_POINT_URL = "https://planetarycomputer.microsoft.com/api/data/v1/item/point"
DATA_PREVIEW_URL = "https://planetarycomputer.microsoft.com/api/data/v1/item/preview.png"


def _classify_ndvi(ndvi: float) -> str:
    if ndvi < 0.0:
        return "Water / Shadow / Non-Vegetated Surface"
    if ndvi < 0.15:
        return "Bare Soil / Urban / Arid Surface"
    if ndvi < 0.35:
        return "Sparse Vegetation / Early Crop Emergence"
    if ndvi < 0.60:
        return "Moderate Healthy Vegetation / Active Canopy"
    return "Dense Vigorous Canopy / Peak Biomass"


class PlanetaryComputerClient:
    """
    Real satellite observation client using Microsoft Planetary Computer STAC & Data APIs.
    Supports Copernicus Sentinel-2 L2A (10m) and Landsat Collection 2 L2 (30m) without requiring user credentials.
    """

    async def search_and_analyze(
        self,
        lat: float,
        lon: float,
        collection: str = "sentinel-2-l2a",
        start_date: Optional[str] = None,
        end_date: Optional[str] = None,
        max_cloud_cover: float = 40.0,
        limit: int = 8,
    ) -> Dict[str, Any]:
        now = datetime.now(timezone.utc)
        if not end_date:
            end_dt = now
        else:
            end_dt = datetime.fromisoformat(end_date.replace("Z", ""))
        if not start_date:
            start_dt = end_dt - timedelta(days=120)
        else:
            start_dt = datetime.fromisoformat(start_date.replace("Z", ""))

        dt_range = f"{start_dt.strftime('%Y-%m-%dT00:00:00Z')}/{end_dt.strftime('%Y-%m-%dT23:59:59Z')}"

        stac_payload = {
            "collections": [collection],
            "intersects": {"type": "Point", "coordinates": [lon, lat]},
            "datetime": dt_range,
            "query": {"eo:cloud_cover": {"lte": max_cloud_cover}},
            "limit": limit,
        }

        try:
            async with httpx.AsyncClient(timeout=25.0) as client:
                stac_resp = await client.post(STAC_SEARCH_URL, json=stac_payload)
                if stac_resp.status_code != 200:
                    return self._unavailable_response(
                        collection,
                        f"STAC Search HTTP {stac_resp.status_code}: {stac_resp.text[:150]}",
                    )

                features = stac_resp.json().get("features", [])
                if not features:
                    return {
                        "data_available": False,
                        "status": "no_scenes_found",
                        "satellite_platform": self._platform_label(collection),
                        "collection": collection,
                        "spatial_resolution_meters": 10.0 if collection == "sentinel-2-l2a" else 30.0,
                        "observations": [],
                        "multitemporal_trend": [],
                        "latest_observation": None,
                        "message": f"No {collection} scenes found between {start_dt.strftime('%Y-%m-%d')} and {end_dt.strftime('%Y-%m-%d')} with cloud cover <= {max_cloud_cover}%.",
                        "data_limitations": [
                            "Try widening the date range or increasing maximum allowed cloud cover %.",
                        ],
                    }

                # Sort newest first
                features.sort(key=lambda x: x.get("properties", {}).get("datetime", ""), reverse=True)

                # Fetch real pixel band reflectance concurrently for up to 6 scenes
                point_tasks = [
                    self._fetch_point_bands(client, lon, lat, collection, feat)
                    for feat in features[:6]
                ]
                observations = await asyncio.gather(*point_tasks)
                valid_obs = [o for o in observations if o is not None]

                if not valid_obs:
                    return self._unavailable_response(
                        collection,
                        "Scenes found in STAC catalog, but band pixel extraction returned no valid reflectance values.",
                    )

                # Sort ascending for time-series chart, keep newest as latest_observation
                latest = valid_obs[0]
                trend = sorted(valid_obs, key=lambda x: x["acquisition_date"])

                ndvi_vals = [o["ndvi_mean"] for o in valid_obs if o["ndvi_mean"] is not None]
                ndvi_stats = {
                    "min": round(min(ndvi_vals), 4) if ndvi_vals else None,
                    "max": round(max(ndvi_vals), 4) if ndvi_vals else None,
                    "mean": round(sum(ndvi_vals) / len(ndvi_vals), 4) if ndvi_vals else None,
                    "count": len(ndvi_vals),
                }

                return {
                    "data_available": True,
                    "status": "success",
                    "satellite_platform": self._platform_label(collection),
                    "collection": collection,
                    "spatial_resolution_meters": 10.0 if collection == "sentinel-2-l2a" else 30.0,
                    "latest_observation": latest,
                    "ndvi_statistics": ndvi_stats,
                    "multitemporal_trend": trend,
                    "observations": valid_obs,
                    "vegetation_indices_description": {
                        "NDVI": "Normalized Difference Vegetation Index: (NIR - Red) / (NIR + Red)",
                        "EVI": "Enhanced Vegetation Index: 2.5 * ((NIR - Red) / (NIR + 6*Red - 7.5*Blue + 1))",
                    },
                    "data_quality": f"Real Satellite Surface Reflectance ({self._platform_label(collection)})",
                    "data_limitations": [
                        "Point NDVI reflects the exact 10m/30m pixel at the selected coordinate; use preview maps for surrounding field patterns.",
                        "Surface reflectance values are scaled per collection (Sentinel-2 L2A scale 0.0001; Landsat C2 L2 scale 0.0000275 - 0.2).",
                    ],
                }
        except Exception as e:
            logger.warning(f"Planetary Computer STAC error: {e}")
            return self._unavailable_response(collection, f"{type(e).__name__}: {e}")

    async def _fetch_point_bands(
        self,
        client: httpx.AsyncClient,
        lon: float,
        lat: float,
        collection: str,
        feature: Dict[str, Any],
    ) -> Optional[Dict[str, Any]]:
        item_id = feature.get("id", "")
        props = feature.get("properties", {})
        dt_str = props.get("datetime", "")[:10]
        cloud_pct = round(float(props.get("eo:cloud_cover", 0.0)), 2)
        platform = props.get("platform", collection)

        if collection == "sentinel-2-l2a":
            assets = ["B04", "B08", "B02"]
            ndvi_expr = quote("(B08-B04)/(B08+B04)", safe="()")
            rgb_preview = (
                f"{DATA_PREVIEW_URL}?collection={collection}&item={item_id}"
                "&assets=B04&assets=B03&assets=B02&color_formula=Gamma+RGB+3.2+Saturation+0.8+Sigmoidal+RGB+12+0.35&max_size=512"
            )
            ndvi_preview = (
                f"{DATA_PREVIEW_URL}?collection={collection}&item={item_id}"
                f"&expression={ndvi_expr}&asset_as_band=true&colormap_name=rdylgn&rescale=-0.2,0.8&max_size=512"
            )
        else:
            assets = ["red", "nir08", "blue"]
            ndvi_expr = quote("(nir08-red)/(nir08+red)", safe="()")
            rgb_preview = (
                f"{DATA_PREVIEW_URL}?collection={collection}&item={item_id}"
                "&assets=red&assets=green&assets=blue&color_formula=Gamma+RGB+2.7+Saturation+1.2&max_size=512"
            )
            ndvi_preview = (
                f"{DATA_PREVIEW_URL}?collection={collection}&item={item_id}"
                f"&expression={ndvi_expr}&asset_as_band=true&colormap_name=rdylgn&rescale=-0.2,0.8&max_size=512"
            )

        try:
            pt_resp = await client.get(
                f"{DATA_POINT_URL}/{lon},{lat}",
                params={"collection": collection, "item": item_id, "assets": assets},
                timeout=15.0,
            )
            if pt_resp.status_code != 200:
                return None

            vals = pt_resp.json().get("values", [])
            if len(vals) < 2 or vals[0] is None or vals[1] is None:
                return None

            raw_red, raw_nir = float(vals[0]), float(vals[1])
            raw_blue = float(vals[2]) if len(vals) > 2 and vals[2] is not None else 0.0

            # Convert DN to surface reflectance [0..1]
            if collection == "sentinel-2-l2a":
                red = raw_red / 10000.0
                nir = raw_nir / 10000.0
                blue = raw_blue / 10000.0
            else:
                red = max(0.0, raw_red * 0.0000275 - 0.2)
                nir = max(0.0, raw_nir * 0.0000275 - 0.2)
                blue = max(0.0, raw_blue * 0.0000275 - 0.2)

            denom_ndvi = nir + red
            ndvi = round((nir - red) / denom_ndvi, 4) if denom_ndvi > 0 else 0.0
            ndvi = max(-1.0, min(1.0, ndvi))

            denom_evi = nir + 6.0 * red - 7.5 * blue + 1.0
            evi = round(2.5 * ((nir - red) / denom_evi), 4) if abs(denom_evi) > 0.001 else 0.0
            evi = max(-1.0, min(1.0, evi))

            return {
                "scene_id": item_id,
                "acquisition_date": dt_str,
                "mission": str(platform).upper(),
                "source": self._platform_label(collection),
                "cloud_cover_pct": cloud_pct,
                "spatial_resolution_m": 10.0 if collection == "sentinel-2-l2a" else 30.0,
                "red_reflectance": round(red, 4),
                "nir_reflectance": round(nir, 4),
                "ndvi_mean": ndvi,
                "evi_mean": evi,
                "vegetation_status": _classify_ndvi(ndvi),
                "rgb_preview_url": rgb_preview,
                "ndvi_preview_url": ndvi_preview,
            }
        except Exception as e:
            logger.debug(f"Point extraction failed for {item_id}: {e}")
            return None

    def _platform_label(self, collection: str) -> str:
        if collection == "sentinel-2-l2a":
            return "Copernicus Sentinel-2 L2A (MSI)"
        return "USGS/NASA Landsat-8/9 Collection 2 L2 (OLI)"

    def _unavailable_response(self, collection: str, reason: str) -> Dict[str, Any]:
        return {
            "data_available": False,
            "status": "unavailable",
            "satellite_platform": self._platform_label(collection),
            "collection": collection,
            "spatial_resolution_meters": 10.0 if collection == "sentinel-2-l2a" else 30.0,
            "latest_observation": None,
            "observations": [],
            "multitemporal_trend": [],
            "error_detail": reason,
            "message": "Satellite observation service is temporarily unavailable.",
            "data_limitations": [
                "No fabricated NDVI or synthetic satellite imagery is displayed when the STAC catalog cannot be reached.",
            ],
        }
