from typing import Dict, Any
from app.integrations.nasa_power import NASAPowerClient

class WaterEngine:
    """
    Water Resource Intelligence Engine.
    Computes hydrological balances, aridity indices, and water stress risk categories.
    """
    def __init__(self):
        self.nasa = NASAPowerClient()

    async def analyze_water_resources(self, lat: float, lon: float) -> Dict[str, Any]:
        climatology = await self.nasa.get_climatology(lat, lon)
        params = climatology.get("parameters", {})
        precip_dict = params.get("PRECTOTCORR", {})
        temp_dict = params.get("T2M", {})
        solar_dict = params.get("ALLSKY_SFC_SW_DWN", {})

        daily_precip = precip_dict.get("ANN", 2.0)
        annual_precip_mm = round(daily_precip * 365.0, 1)

        # Approximate annual potential evapotranspiration (PET) using Hargreaves-Samani method
        # Convert NASA POWER solar GHI from kWh/m2/day to MJ/m2/day (* 3.6) and apply typical diurnal sqrt(dT)
        annual_t_mean = temp_dict.get("ANN", 20.0)
        annual_solar_ghi = solar_dict.get("ANN", 4.8)
        annual_solar_mj_day = annual_solar_ghi * 3.6
        daily_pet_mm = 0.0023 * (annual_t_mean + 17.8) * (14.0 ** 0.5) * (annual_solar_mj_day * 0.408)
        annual_pet_mm = round(max(250.0, daily_pet_mm * 365.0), 1)

        # Aridity Index (AI = P / PET) - UNEP Standard Classification
        aridity_index = round(annual_precip_mm / annual_pet_mm, 2) if annual_pet_mm > 0 else 1.0

        if aridity_index < 0.05:
            unep_class = "Hyper-Arid"
            water_stress_score = 4.0
            water_stress_level = "Extreme Water Stress"
        elif aridity_index < 0.20:
            unep_class = "Arid"
            water_stress_score = 3.5
            water_stress_level = "High Water Stress"
        elif aridity_index < 0.50:
            unep_class = "Semi-Arid"
            water_stress_score = 2.5
            water_stress_level = "Medium Water Stress"
        elif aridity_index < 0.65:
            unep_class = "Dry Sub-Humid"
            water_stress_score = 1.5
            water_stress_level = "Low-to-Medium Water Stress"
        else:
            unep_class = "Humid"
            water_stress_score = 0.5
            water_stress_level = "Low Water Stress (Adequate Moisture)"

        # Monthly Water Balance
        months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]
        monthly_balance = []
        for m in months:
            p_m = round(precip_dict.get(m, daily_precip) * 30.5, 1)
            pet_m = round(annual_pet_mm / 12.0, 1)
            balance = round(p_m - pet_m, 1)
            monthly_balance.append({
                "month": m,
                "precipitation_mm": p_m,
                "potential_evapotranspiration_mm": pet_m,
                "net_deficit_surplus_mm": balance,
            })

        return {
            "annual_precipitation_mm": annual_precip_mm,
            "annual_potential_evapotranspiration_mm": annual_pet_mm,
            "aridity_index": aridity_index,
            "unep_climate_zone": unep_class,
            "water_stress_index": water_stress_score,
            "water_stress_level": water_stress_level,
            "monthly_balance": monthly_balance,
            "data_quality": "Observed / Model-Derived Hydrological Climatology",
            "sources": ["NASA POWER Climatology", "UNEP Aridity Classification"],
        }
