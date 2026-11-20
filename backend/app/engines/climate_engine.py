from typing import Dict, Any
from app.integrations.nasa_power import NASAPowerClient

class ClimateEngine:
    """
    Climate Risk Intelligence Engine.
    Evaluates acute and chronic climate hazards aligned with IPCC AR6 Working Group II framework.
    """
    def __init__(self):
        self.nasa = NASAPowerClient()

    async def analyze_climate_risks(self, lat: float, lon: float) -> Dict[str, Any]:
        climatology = await self.nasa.get_climatology(lat, lon)
        params = climatology.get("parameters", {})
        t_max_dict = params.get("T2M_MAX", {})
        t_min_dict = params.get("T2M_MIN", {})
        p_dict = params.get("PRECTOTCORR", {})
        w_dict = params.get("WS10M", {})

        months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]
        t_max_vals = [t_max_dict.get(m, 25.0) for m in months]
        p_vals = [p_dict.get(m, 2.0) * 30.5 for m in months]
        w_vals = [w_dict.get(m, 4.0) for m in months]

        peak_t_max = max(t_max_vals)
        annual_p = sum(p_vals)
        peak_wind = max(w_vals)

        # 1. Heat Stress Risk (0 - 100)
        if peak_t_max >= 42.0:
            heat_risk = 92.0
            heat_level = "Severe"
        elif peak_t_max >= 37.0:
            heat_risk = 75.0
            heat_level = "High"
        elif peak_t_max >= 32.0:
            heat_risk = 48.0
            heat_level = "Moderate"
        else:
            heat_risk = 20.0
            heat_level = "Low"

        # 2. Drought Risk (0 - 100)
        if annual_p < 200.0:
            drought_risk = 90.0
            drought_level = "Severe"
        elif annual_p < 450.0:
            drought_risk = 72.0
            drought_level = "High"
        elif annual_p < 800.0:
            drought_risk = 45.0
            drought_level = "Moderate"
        else:
            drought_risk = 20.0
            drought_level = "Low"

        # 3. Heavy Precipitation & Flood Risk
        max_monthly_p = max(p_vals)
        if max_monthly_p > 350.0:
            flood_risk = 85.0
            flood_level = "High"
        elif max_monthly_p > 200.0:
            flood_risk = 55.0
            flood_level = "Moderate"
        else:
            flood_risk = 25.0
            flood_level = "Low"

        # 4. Wind Hazard Risk
        if peak_wind > 9.0:
            wind_risk = 70.0
            wind_level = "High"
        elif peak_wind > 6.5:
            wind_risk = 45.0
            wind_level = "Moderate"
        else:
            wind_risk = 20.0
            wind_level = "Low"

        # Overall composite climate vulnerability score
        overall_score = round(heat_risk * 0.35 + drought_risk * 0.35 + flood_risk * 0.15 + wind_risk * 0.15, 1)

        if overall_score >= 75.0:
            overall_category = "Severe Risk"
        elif overall_score >= 55.0:
            overall_category = "High Risk"
        elif overall_score >= 35.0:
            overall_category = "Moderate Risk"
        else:
            overall_category = "Low Risk"

        return {
            "overall_climate_risk_score": overall_score,
            "overall_risk_category": overall_category,
            "hazards": {
                "heat_stress": {
                    "score": heat_risk,
                    "level": heat_level,
                    "peak_monthly_max_temp_c": round(peak_t_max, 1),
                    "impact": "Photosynthetic inhibition, livestock thermal stress, elevated evaporative demand",
                },
                "drought_hazard": {
                    "score": drought_risk,
                    "level": drought_level,
                    "annual_rainfall_mm": round(annual_p, 1),
                    "impact": "Soil moisture exhaustion, crop yield penalty, aquifer drawdown",
                },
                "heavy_precipitation": {
                    "score": flood_risk,
                    "level": flood_level,
                    "peak_monthly_rainfall_mm": round(max_monthly_p, 1),
                    "impact": "Surface runoff, topsoil erosion, nutrient leaching",
                },
                "extreme_wind": {
                    "score": wind_risk,
                    "level": wind_level,
                    "peak_monthly_wind_ms": round(peak_wind, 1),
                    "impact": "Crop lodging, structural wind loads, soil sandblasting",
                },
            },
            "adaptation_recommendations": [
                "Implement climate-resilient crop varieties with elevated thermal and drought thresholds.",
                "Adopt agroforestry buffers and windbreaks to moderate extreme microclimatic exposure.",
                "Deploy rainwater harvesting and deep soil mulching to conserve moisture reserves.",
            ],
            "methodology": "IPCC AR6 Risk Assessment Framework (Hazard × Vulnerability)",
            "data_quality": "Historical Climatology Baseline (1991-2020 NASA Observation Window)",
        }
