import httpx
import logging
from typing import Dict, Any, List
from app.integrations.nasa_power import NASAPowerClient

logger = logging.getLogger(__name__)

OPEN_METEO_CLIMATE_URL = "https://climate-api.open-meteo.com/v1/climate"


class ClimateEngine:
    """
    Climate Risk Intelligence Engine.
    Combines NASA POWER historical climatology with Open-Meteo CMIP6 climate projections
    to compute locally calculated hazard & vulnerability indicators informed by IPCC AR6 concepts.
    """

    def __init__(self):
        self.nasa = NASAPowerClient()

    async def _fetch_cmip6_projection(self, lat: float, lon: float) -> Dict[str, Any]:
        """Fetch real CMIP6 mid-century (2035-2045) climate projection from Open-Meteo Climate API."""
        params = {
            "latitude": round(lat, 4),
            "longitude": round(lon, 4),
            "start_date": "2035-01-01",
            "end_date": "2040-12-31",
            "models": "MRI_AGCM3_2_S",
            "daily": "temperature_2m_mean,temperature_2m_max,precipitation_sum",
        }
        try:
            async with httpx.AsyncClient(timeout=18.0) as client:
                resp = await client.get(OPEN_METEO_CLIMATE_URL, params=params)
                if resp.status_code == 200:
                    data = resp.json()
                    daily = data.get("daily", {})
                    t_means = [v for v in daily.get("temperature_2m_mean", []) if v is not None]
                    t_maxs = [v for v in daily.get("temperature_2m_max", []) if v is not None]
                    precips = [v for v in daily.get("precipitation_sum", []) if v is not None]

                    if t_means:
                        n_years = max(1.0, len(t_means) / 365.25)
                        proj_mean_temp = round(sum(t_means) / len(t_means), 2)
                        proj_peak_temp = round(max(t_maxs), 1) if t_maxs else None
                        hot_days_yr = round(sum(1 for t in t_maxs if t >= 35.0) / n_years, 1) if t_maxs else None
                        proj_annual_precip = round(sum(precips) / n_years, 1) if precips else None

                        return {
                            "data_available": True,
                            "source": "Open-Meteo CMIP6 Climate API (MRI-AGCM3-2-S High-Res)",
                            "time_period": "2035 - 2040 (Near-to-Mid-Term Projection)",
                            "scenario": "CMIP6 High-Resolution SSP-aligned Run",
                            "projected_mean_temp_c": proj_mean_temp,
                            "projected_peak_temp_c": proj_peak_temp,
                            "projected_hot_days_gt35c_per_yr": hot_days_yr,
                            "projected_annual_precip_mm": proj_annual_precip,
                        }
        except Exception as e:
            logger.warning(f"Open-Meteo CMIP6 climate request failed: {e}")

        return {
            "data_available": False,
            "source": "Open-Meteo CMIP6 Climate API (Unavailable)",
            "time_period": "2035 - 2040",
            "scenario": "Unavailable",
        }

    async def analyze_climate_risks(self, lat: float, lon: float) -> Dict[str, Any]:
        climatology = await self.nasa.get_climatology(lat, lon)
        cmip6 = await self._fetch_cmip6_projection(lat, lon)

        params = climatology.get("parameters", {})
        t_mean_dict = params.get("T2M", {})
        t_max_dict = params.get("T2M_MAX", {})
        p_dict = params.get("PRECTOTCORR", {})
        w_dict = params.get("WS10M", {})

        months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]
        t_mean_vals = [float(t_mean_dict.get(m, 20.0)) for m in months]
        t_max_vals = [float(t_max_dict.get(m, 25.0)) for m in months]
        p_vals = [float(p_dict.get(m, 2.0)) * 30.5 for m in months]
        w_vals = [float(w_dict.get(m, 4.0)) for m in months]

        hist_mean_temp = round(sum(t_mean_vals) / 12.0, 2)
        peak_t_max = max(t_max_vals)
        annual_p = sum(p_vals)
        peak_wind = max(w_vals)
        max_monthly_p = max(p_vals)

        # 1. Extreme Heat Risk (0 - 100)
        if peak_t_max >= 42.0:
            heat_risk, heat_level = 92.0, "Severe"
        elif peak_t_max >= 37.0:
            heat_risk, heat_level = 75.0, "High"
        elif peak_t_max >= 32.0:
            heat_risk, heat_level = 48.0, "Moderate"
        else:
            heat_risk, heat_level = 20.0, "Low"

        # 2. Drought Exposure (0 - 100)
        if annual_p < 200.0:
            drought_risk, drought_level = 90.0, "Severe"
        elif annual_p < 450.0:
            drought_risk, drought_level = 72.0, "High"
        elif annual_p < 800.0:
            drought_risk, drought_level = 45.0, "Moderate"
        else:
            drought_risk, drought_level = 20.0, "Low"

        # 3. Heavy Precipitation & Flood Risk
        if max_monthly_p > 350.0:
            flood_risk, flood_level = 85.0, "High"
        elif max_monthly_p > 200.0:
            flood_risk, flood_level = 55.0, "Moderate"
        else:
            flood_risk, flood_level = 25.0, "Low"

        # 4. Water Stress Index (Aridity approximation: PET vs P)
        approx_pet_mm = max(600.0, hist_mean_temp * 65.0)
        aridity_ratio = annual_p / approx_pet_mm
        if aridity_ratio < 0.2:
            water_stress_risk, water_stress_level = 88.0, "Severe"
        elif aridity_ratio < 0.5:
            water_stress_risk, water_stress_level = 65.0, "High"
        elif aridity_ratio < 0.8:
            water_stress_risk, water_stress_level = 40.0, "Moderate"
        else:
            water_stress_risk, water_stress_level = 18.0, "Low"

        # 5. Extreme Wind Hazard
        if peak_wind > 9.0:
            wind_risk, wind_level = 70.0, "High"
        elif peak_wind > 6.5:
            wind_risk, wind_level = 45.0, "Moderate"
        else:
            wind_risk, wind_level = 20.0, "Low"

        overall_score = round(
            heat_risk * 0.30 + drought_risk * 0.25 + water_stress_risk * 0.20 + flood_risk * 0.15 + wind_risk * 0.10,
            1,
        )

        if overall_score >= 75.0:
            overall_category = "Severe Vulnerability"
        elif overall_score >= 55.0:
            overall_category = "High Vulnerability"
        elif overall_score >= 35.0:
            overall_category = "Moderate Vulnerability"
        else:
            overall_category = "Low Vulnerability"

        # Projected warming delta if CMIP6 succeeded
        warming_delta_c = None
        if cmip6.get("data_available") and cmip6.get("projected_mean_temp_c") is not None:
            warming_delta_c = round(cmip6["projected_mean_temp_c"] - hist_mean_temp, 2)
            cmip6["warming_delta_vs_baseline_c"] = warming_delta_c

        monthly_profile: List[Dict[str, Any]] = []
        for idx, m in enumerate(months):
            monthly_profile.append({
                "month": m,
                "temp_max_c": round(t_max_vals[idx], 1),
                "temp_mean_c": round(t_mean_vals[idx], 1),
                "precipitation_mm": round(p_vals[idx], 1),
            })

        return {
            "location": {"latitude": lat, "longitude": lon},
            "overall_climate_risk_score": overall_score,
            "overall_risk_category": overall_category,
            "baseline_period": "30-Year Climatology (NASA POWER)",
            "nasa_data_available": climatology.get("data_available", False),
            "cmip6_projection": cmip6,
            "hazards": {
                "heat_stress": {
                    "score": heat_risk,
                    "level": heat_level,
                    "peak_monthly_max_temp_c": round(peak_t_max, 1),
                    "unit": "°C",
                    "impact": "Photosynthetic inhibition, thermal crop stress, elevated evaporative demand",
                },
                "drought_hazard": {
                    "score": drought_risk,
                    "level": drought_level,
                    "annual_rainfall_mm": round(annual_p, 1),
                    "unit": "mm/yr",
                    "impact": "Soil moisture exhaustion, crop yield penalty, aquifer drawdown",
                },
                "water_stress": {
                    "score": water_stress_risk,
                    "level": water_stress_level,
                    "aridity_ratio": round(aridity_ratio, 2),
                    "unit": "P / PET ratio",
                    "impact": "Chronic irrigation deficit requiring pressurized drip & mulching",
                },
                "heavy_precipitation": {
                    "score": flood_risk,
                    "level": flood_level,
                    "peak_monthly_rainfall_mm": round(max_monthly_p, 1),
                    "unit": "mm/month",
                    "impact": "Surface runoff, topsoil erosion, nutrient leaching",
                },
                "extreme_wind": {
                    "score": wind_risk,
                    "level": wind_level,
                    "peak_monthly_wind_ms": round(peak_wind, 1),
                    "unit": "m/s",
                    "impact": "Crop lodging, structural wind loads, soil sandblasting",
                },
            },
            "monthly_hazard_profile": monthly_profile,
            "adaptation_recommendations": [
                "Deploy perimeter agroforestry windbreaks to reduce evapotranspiration and wind stress.",
                "Transition to subsurface or surface drip irrigation with soil moisture sensors.",
                "Select heat-tolerant and drought-resilient crop varieties matched to projected warming.",
                "Construct rainwater harvesting / retention swales to buffer precipitation volatility.",
            ],
            "methodology": (
                "Locally calculated composite climate risk indices informed by IPCC AR6 WG2 hazard-exposure-vulnerability concepts. "
                "Historical baseline derives from NASA POWER 30-year climatology; near-term projections derive from Open-Meteo CMIP6 (MRI-AGCM3-2-S)."
            ),
            "provenance_breakdown": {
                "historical_observations": climatology.get("source"),
                "climate_projections": cmip6.get("source"),
                "risk_scoring": "Locally Calculated Composite Risk Estimate (Not an official IPCC assessment report)",
            },
            "uncertainty_and_limitations": [
                "Risk scores are locally calculated heuristic indices, not official IPCC country or regional assessments.",
                "CMIP6 daily model outputs reflect ~20 km grid resolution and carry inter-model climate sensitivity spread.",
                "Local microclimate effects (urban heat island, slope aspect, groundwater depth) require site-level verification.",
            ],
        }
