import math
from typing import Dict, Any, List

class IrrigationEngine:
    """
    Smart Irrigation Engine.
    Implements FAO Irrigation and Drainage Paper No. 56 (Allen et al., 1998):
    Standardized Penman-Monteith Reference Evapotranspiration (ET0) Equation.
    """

    def calculate_et0_penman_monteith(
        self,
        t_mean: float,        # Mean air temperature (°C)
        rh_mean: float,       # Mean relative humidity (%)
        u2: float,            # Wind speed at 2m height (m/s)
        solar_rad_mj_m2: float, # Solar radiation (MJ/m^2/day)
        elevation_m: float = 100.0,
    ) -> float:
        """
        FAO-56 Penman-Monteith Reference Evapotranspiration.
        ET0 = [0.408 * Delta * (Rn - G) + gamma * (900 / (T + 273)) * u2 * (es - ea)] / [Delta + gamma * (1 + 0.34 * u2)]
        """
        # 1. Atmospheric pressure P (kPa)
        p = 101.3 * (((293.0 - 0.0065 * elevation_m) / 293.0) ** 5.26)

        # 2. Psychrometric constant gamma (kPa/°C)
        gamma = 0.000665 * p

        # 3. Saturation vapour pressure es (kPa)
        es = 0.6108 * math.exp((17.27 * t_mean) / (t_mean + 237.3))

        # 4. Actual vapour pressure ea (kPa)
        ea = es * (rh_mean / 100.0)

        # 5. Slope of saturation vapour pressure curve Delta (kPa/°C)
        delta = (4098.0 * es) / ((t_mean + 237.3) ** 2)

        # 6. Net radiation Rn approximation (MJ/m^2/day)
        # Net shortwave radiation with albedo = 0.23 (reference grass crop)
        rns = (1.0 - 0.23) * solar_rad_mj_m2
        # Net longwave radiation estimation
        rnl = 0.2 * solar_rad_mj_m2 # typical atmospheric emissivity reduction
        rn = max(0.5, rns - rnl)

        # Soil heat flux G is negligible on daily scale (G ~ 0)
        g = 0.0

        # Penman-Monteith numerator and denominator
        num = 0.408 * delta * (rn - g) + gamma * (900.0 / (t_mean + 273.0)) * u2 * (es - ea)
        den = delta + gamma * (1.0 + 0.34 * u2)

        et0 = max(0.2, num / den)
        return round(et0, 2)

    def calculate_irrigation_schedule(
        self,
        crop_name: str,
        kc_mid: float,
        annual_et0_daily_mean: float,
        monthly_precip_mm: Dict[str, float],
        irrigation_method: str = "drip", # drip (90%), sprinkler (75%), furrow (60%)
        area_hectares: float = 10.0,
    ) -> Dict[str, Any]:
        """
        Computes monthly crop water requirement (ETc = Kc * ET0) and net irrigation needs.
        """
        efficiencies = {
            "drip": 0.90,
            "sprinkler": 0.75,
            "furrow": 0.55,
            "flood": 0.50,
        }
        eff = efficiencies.get(irrigation_method.lower(), 0.80)

        months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]
        days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

        monthly_schedule = []
        total_gross_m3 = 0.0
        total_net_m3 = 0.0

        for m, d in zip(months, days):
            monthly_et0 = annual_et0_daily_mean * d
            monthly_etc = monthly_et0 * kc_mid # Crop evapotranspiration mm
            p_eff = monthly_precip_mm.get(m, 20.0) * 0.8 # Effective precipitation (~80% infiltrates)
            
            # Net irrigation depth (mm)
            net_irrigation_mm = max(0.0, monthly_etc - p_eff)
            # Gross irrigation depth (mm) accounting for application efficiency
            gross_irrigation_mm = round(net_irrigation_mm / eff, 1)

            # Volumetric demand (1 mm on 1 ha = 10 m³)
            net_vol_m3 = round(net_irrigation_mm * 10.0 * area_hectares, 1)
            gross_vol_m3 = round(gross_irrigation_mm * 10.0 * area_hectares, 1)

            total_net_m3 += net_vol_m3
            total_gross_m3 += gross_vol_m3

            monthly_schedule.append({
                "month": m,
                "et0_mm": round(monthly_et0, 1),
                "etc_mm": round(monthly_etc, 1),
                "effective_precipitation_mm": round(p_eff, 1),
                "net_irrigation_mm": round(net_irrigation_mm, 1),
                "gross_irrigation_mm": gross_irrigation_mm,
                "gross_volume_m3": gross_vol_m3,
            })

        # Water savings comparison against flood irrigation
        flood_vol_m3 = total_net_m3 / 0.50
        water_saved_pct = round(((flood_vol_m3 - total_gross_m3) / flood_vol_m3) * 100.0, 1)

        return {
            "crop": crop_name,
            "crop_coefficient_kc": kc_mid,
            "irrigation_method": irrigation_method.capitalize(),
            "system_application_efficiency_pct": round(eff * 100.0, 1),
            "area_hectares": area_hectares,
            "total_annual_net_water_m3": round(total_net_m3, 0),
            "total_annual_gross_water_m3": round(total_gross_m3, 0),
            "water_savings_vs_traditional_flood_pct": water_saved_pct,
            "monthly_schedule": monthly_schedule,
            "recommendations": [
                f"Utilize {irrigation_method.capitalize()} system with soil moisture tension sensors to avoid deep percolation.",
                "Schedule irrigation events in early morning or late evening to minimize direct atmospheric evaporation.",
                f"Projected {water_saved_pct}% water conservation relative to conventional surface inundation.",
            ],
            "methodology": "FAO-56 Penman-Monteith (ET0) & Dual Crop Coefficient Framework",
        }
