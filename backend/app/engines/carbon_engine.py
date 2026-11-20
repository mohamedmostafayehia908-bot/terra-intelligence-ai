from typing import Dict, Any

class CarbonEngine:
    """
    Carbon Footprint & GHG Accounting Engine.
    Uses IPCC AR6 WG3 Chapter 6 emission factors and FAOSTAT agricultural emission metrics.
    """
    # Grid & Fuel Emission Factors (kg CO2e per unit)
    FACTORS = {
        "grid_electricity_kwh": 0.475, # Global IEA average kg CO2e / kWh
        "solar_pv_lifecycle_kwh": 0.041, # Full lifecycle NREL/IPCC median
        "wind_onshore_lifecycle_kwh": 0.011,
        "diesel_liter": 2.68, # Direct combustion
        "natural_gas_m3": 2.03,
        "synthetic_nitrogen_fertilizer_kg_n": 5.8, # Production + N2O field emission (IPCC Tier 1)
        "paddy_rice_hectare_season": 1250.0, # CH4 emission in flooded rice
        "tractor_fieldwork_hour": 18.5, # Fuel combustion per operating hour
    }

    def estimate_emissions(
        self,
        annual_electricity_kwh: float = 50000.0,
        renewable_electricity_kwh: float = 0.0,
        diesel_liters: float = 2000.0,
        nitrogen_fertilizer_kg: float = 1500.0,
        agricultural_area_ha: float = 20.0,
        crop_type: str = "Wheat",
    ) -> Dict[str, Any]:
        """
        Calculates Scope 1 & Scope 2 greenhouse gas emissions (t CO2e/year)
        and models renewable displacement opportunities.
        """
        # Scope 2: Grid Electricity
        net_grid_kwh = max(0.0, annual_electricity_kwh - renewable_electricity_kwh)
        electricity_emissions_tco2e = (net_grid_kwh * self.FACTORS["grid_electricity_kwh"]) / 1000.0

        # Scope 1: Diesel Machinery
        diesel_emissions_tco2e = (diesel_liters * self.FACTORS["diesel_liter"]) / 1000.0

        # Scope 1: Agricultural inputs (fertilizer N2O & cultivation)
        fertilizer_emissions_tco2e = (nitrogen_fertilizer_kg * self.FACTORS["synthetic_nitrogen_fertilizer_kg_n"]) / 1000.0

        # Crop specific emissions (e.g. methane for rice)
        crop_specific_tco2e = 0.0
        if "rice" in crop_type.lower():
            crop_specific_tco2e = (agricultural_area_ha * self.FACTORS["paddy_rice_hectare_season"]) / 1000.0

        total_emissions_tco2e = round(
            electricity_emissions_tco2e + diesel_emissions_tco2e + fertilizer_emissions_tco2e + crop_specific_tco2e, 2
        )

        # Renewable offset potential
        potential_solar_offset_tco2e = round(
            (annual_electricity_kwh * (self.FACTORS["grid_electricity_kwh"] - self.FACTORS["solar_pv_lifecycle_kwh"])) / 1000.0, 2
        )

        return {
            "total_emissions_tco2e": total_emissions_tco2e,
            "breakdown": {
                "electricity_scope_2_tco2e": round(electricity_emissions_tco2e, 2),
                "machinery_diesel_scope_1_tco2e": round(diesel_emissions_tco2e, 2),
                "fertilizer_soil_n2o_tco2e": round(fertilizer_emissions_tco2e, 2),
                "crop_soil_emissions_tco2e": round(crop_specific_tco2e, 2),
            },
            "carbon_intensity_per_hectare": round(total_emissions_tco2e / max(1.0, agricultural_area_ha), 2),
            "reduction_opportunities": [
                {
                    "intervention": "Solar PV Microgrid Replacement",
                    "annual_avoidance_tco2e": potential_solar_offset_tco2e,
                    "method": "Displace grid electricity with zero-marginal-emission on-site solar.",
                },
                {
                    "intervention": "Precision Nitrogen Management",
                    "annual_avoidance_tco2e": round(fertilizer_emissions_tco2e * 0.25, 2),
                    "method": "Apply split-dose fertigation and nitrification inhibitors to cut N2O by 25%.",
                },
                {
                    "intervention": "Solar-Powered Drip Irrigation",
                    "annual_avoidance_tco2e": round(diesel_emissions_tco2e * 0.80, 2),
                    "method": "Replace diesel water pumping gensets with direct DC solar pumps.",
                },
            ],
            "emission_factors_used": self.FACTORS,
            "methodology": "GHG Protocol Corporate Standard & IPCC 2019 Refinement to 2006 Guidelines",
            "data_quality": "Model-Generated Estimation from Documented Scientific Emission Factors",
        }
