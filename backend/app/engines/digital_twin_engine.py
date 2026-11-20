from typing import Dict, Any, List
from app.engines.energy_engine import EnergyEngine
from app.engines.agriculture_engine import AgricultureEngine
from app.engines.irrigation_engine import IrrigationEngine
from app.engines.carbon_engine import CarbonEngine

class DigitalTwinEngine:
    """
    Environmental Digital Twin & What-If Scenario Simulator.
    Simulates hypothetical parameter variations across energy, agriculture,
    irrigation, and carbon footprint using underlying coupled physical models.
    """
    def __init__(self):
        self.energy = EnergyEngine()
        self.agri = AgricultureEngine()
        self.irrigation = IrrigationEngine()
        self.carbon = CarbonEngine()

    async def simulate_scenarios(
        self,
        lat: float,
        lon: float,
        scenarios: List[Dict[str, Any]],
    ) -> Dict[str, Any]:
        """
        Executes coupled physical simulations for each scenario configuration.
        """
        results = []

        for s in scenarios:
            name = s.get("name", "Custom Scenario")
            solar_kw = float(s.get("solar_capacity_kw", 100.0))
            crop_name = s.get("crop_name", "Wheat")
            area_ha = float(s.get("agricultural_area_ha", 20.0))
            irrigation_method = s.get("irrigation_method", "drip")
            annual_grid_kwh = float(s.get("annual_electricity_kwh", 80000.0))

            # 1. Run Energy model
            solar_res = await self.energy.analyze_solar(lat, lon, required_capacity_kw=solar_kw)
            solar_gen_kwh = solar_res["annual_energy_production_kwh"]

            # 2. Run Irrigation model
            irrig_res = self.irrigation.calculate_irrigation_schedule(
                crop_name=crop_name,
                kc_mid=1.15,
                annual_et0_daily_mean=4.2,
                monthly_precip_mm={"JAN": 15, "JUL": 5, "ANN": 300},
                irrigation_method=irrigation_method,
                area_hectares=area_ha,
            )
            gross_water_m3 = irrig_res["total_annual_gross_water_m3"]

            # 3. Run Carbon model
            carbon_res = self.carbon.estimate_emissions(
                annual_electricity_kwh=annual_grid_kwh,
                renewable_electricity_kwh=solar_gen_kwh,
                agricultural_area_ha=area_ha,
                crop_type=crop_name,
            )

            # 4. Composite sustainability index for scenario (0-100)
            renewable_share = min(100.0, (solar_gen_kwh / max(1.0, annual_grid_kwh)) * 100.0)
            water_eff = irrig_res["system_application_efficiency_pct"]
            carbon_intensity = carbon_res["carbon_intensity_per_hectare"]
            
            scenario_score = round(
                renewable_share * 0.40 + water_eff * 0.40 + max(0.0, 100.0 - carbon_intensity * 20.0) * 0.20, 1
            )

            results.append({
                "scenario_name": name,
                "parameters": {
                    "solar_capacity_kw": solar_kw,
                    "crop_name": crop_name,
                    "agricultural_area_ha": area_ha,
                    "irrigation_method": irrigation_method,
                },
                "outputs": {
                    "annual_solar_generation_mwh": round(solar_gen_kwh / 1000.0, 1),
                    "annual_irrigation_water_m3": gross_water_m3,
                    "annual_carbon_emissions_tco2e": carbon_res["total_emissions_tco2e"],
                    "renewable_electricity_share_pct": round(renewable_share, 1),
                    "irrigation_efficiency_pct": water_eff,
                    "scenario_sustainability_index": scenario_score,
                },
            })

        # Rank scenarios by sustainability index
        results.sort(key=lambda x: x["outputs"]["scenario_sustainability_index"], reverse=True)

        return {
            "simulation_label": "SIMULATED SCENARIO — Physical Model Estimates, Not Guaranteed Outcomes",
            "location": {"latitude": lat, "longitude": lon},
            "scenarios_evaluated": results,
            "best_performing_scenario": results[0]["scenario_name"] if results else None,
            "methodology": "Coupled Multi-Objective Physical Modeling (PVPS + FAO-56 + IPCC AR6)",
        }
