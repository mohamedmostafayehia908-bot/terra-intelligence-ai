import json
import os
from typing import Dict, Any, List
from app.integrations.nasa_power import NASAPowerClient

class AgricultureEngine:
    """
    Agricultural Intelligence & Crop Suitability Engine for Terra Intelligence AI.
    Applies agronomic boundary algorithms to evaluate crop viability,
    limiting factors, thermal match, and seasonal planning.
    """
    def __init__(self):
        self.nasa = NASAPowerClient()
        self.crops_file = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data", "crops.json")
        self.crops_db = self._load_crops()

    def _load_crops(self) -> List[Dict[str, Any]]:
        try:
            with open(self.crops_file, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return []

    async def analyze_location(
        self,
        lat: float,
        lon: float,
        soil_ph: float = 6.8,
        irrigation_available: bool = False,
        selected_crop_names: List[str] = None,
    ) -> Dict[str, Any]:
        """
        Evaluates agricultural suitability across all registered crops for a location.
        """
        climatology = await self.nasa.get_climatology(lat, lon)
        params = climatology.get("parameters", {})
        temp_dict = params.get("T2M", {})
        precip_dict = params.get("PRECTOTCORR", {})

        mean_temp = temp_dict.get("ANN", 20.0)
        daily_precip = precip_dict.get("ANN", 2.0)
        annual_precip_mm = daily_precip * 365.0

        evaluated_crops = []
        for crop in self.crops_db:
            if selected_crop_names and crop["name"] not in selected_crop_names:
                continue

            score, limiting_factors, favorable_factors = self._calculate_suitability(
                crop=crop,
                mean_temp=mean_temp,
                annual_precip_mm=annual_precip_mm,
                soil_ph=soil_ph,
                irrigation_available=irrigation_available,
            )

            evaluated_crops.append({
                "name": crop["name"],
                "scientific_name": crop["scientific_name"],
                "family": crop.get("family", ""),
                "category": crop["category"],
                "suitability_score": score,
                "suitability_level": self._score_to_level(score),
                "limiting_factors": limiting_factors,
                "favorable_factors": favorable_factors,
                "growing_days": f"{crop['growing_days_min']} - {crop['growing_days_max']} days",
                "water_requirement_mm": f"{crop['water_optimal_min_mm']} - {crop['water_optimal_max_mm']} mm",
                "kc_mid": crop.get("kc_mid", 1.15),
            })

        # Sort by suitability score descending
        evaluated_crops.sort(key=lambda x: x["suitability_score"], reverse=True)

        return {
            "location_agroclimate": {
                "annual_mean_temperature_c": round(mean_temp, 1),
                "annual_precipitation_mm": round(annual_precip_mm, 1),
                "soil_ph": soil_ph,
                "irrigation_considered": irrigation_available,
            },
            "recommended_crops": evaluated_crops[:8],
            "all_evaluated_crops": evaluated_crops,
            "methodology": "Rule-Based Agronomic Boundary Suitability Model v1.0",
            "data_quality": "Model-Generated Evaluation from NASA Climatology & FAO Boundary Limits",
            "disclaimer": "Suitability scores are decision-support estimates. Field validation, pest pressures, and local micro-soils must be confirmed prior to planting.",
        }

    def _calculate_suitability(
        self,
        crop: Dict[str, Any],
        mean_temp: float,
        annual_precip_mm: float,
        soil_ph: float,
        irrigation_available: bool,
    ) -> tuple:
        limiting = []
        favorable = []

        # 1. Thermal scoring (40% weight)
        t_min = crop["temp_min"]
        t_opt_min = crop["temp_optimal_min"]
        t_opt_max = crop["temp_optimal_max"]
        t_max = crop["temp_max"]

        if mean_temp < t_min:
            t_score = 0.0
            limiting.append(f"Temperature ({mean_temp:.1f}°C) is below minimum threshold ({t_min}°C)")
        elif mean_temp > t_max:
            t_score = 0.0
            limiting.append(f"Temperature ({mean_temp:.1f}°C) exceeds maximum thermal tolerance ({t_max}°C)")
        elif t_opt_min <= mean_temp <= t_opt_max:
            t_score = 100.0
            favorable.append(f"Mean temperature ({mean_temp:.1f}°C) is within optimal range ({t_opt_min}-{t_opt_max}°C)")
        elif mean_temp < t_opt_min:
            t_score = ((mean_temp - t_min) / (t_opt_min - t_min)) * 85.0
            limiting.append(f"Temperature is sub-optimal (cool for this crop)")
        else: # mean_temp > t_opt_max
            t_score = ((t_max - mean_temp) / (t_max - t_opt_max)) * 85.0
            limiting.append(f"Temperature is supra-optimal (heat stress risk)")

        # 2. Water / Precipitation scoring (40% weight)
        w_min = crop["water_min_mm"]
        w_opt_min = crop["water_optimal_min_mm"]
        w_opt_max = crop["water_optimal_max_mm"]
        w_max = crop["water_max_mm"]

        effective_water = annual_precip_mm + (500.0 if irrigation_available else 0.0)

        if effective_water < w_min:
            w_score = max(5.0, (effective_water / w_min) * 40.0)
            limiting.append(f"Water deficit: {effective_water:.0f} mm vs minimum required {w_min:.0f} mm")
        elif effective_water > w_max:
            w_score = max(20.0, 100.0 - (effective_water - w_max) * 0.05)
            limiting.append(f"Excess water / waterlogging risk ({effective_water:.0f} mm)")
        elif w_opt_min <= effective_water <= w_opt_max:
            w_score = 100.0
            favorable.append(f"Water availability matches optimal seasonal water requirements")
        else:
            w_score = 80.0

        # 3. Soil pH scoring (20% weight)
        ph_min = crop.get("soil_ph_min", 5.5)
        ph_max = crop.get("soil_ph_max", 7.5)

        if ph_min <= soil_ph <= ph_max:
            ph_score = 100.0
            favorable.append(f"Soil pH ({soil_ph:.1f}) is within tolerance range ({ph_min}-{ph_max})")
        else:
            ph_score = max(20.0, 100.0 - abs(soil_ph - (ph_min + ph_max) / 2.0) * 35.0)
            limiting.append(f"Soil pH ({soil_ph:.1f}) diverges from target range ({ph_min}-{ph_max})")

        total_score = round(t_score * 0.40 + w_score * 0.40 + ph_score * 0.20, 1)
        return (total_score, limiting, favorable)

    def _score_to_level(self, score: float) -> str:
        if score >= 85.0:
            return "Highly Suitable"
        elif score >= 70.0:
            return "Moderately Suitable"
        elif score >= 50.0:
            return "Marginally Suitable"
        else:
            return "Not Suitable (High Risk)"
