from typing import Dict, Any, List
from app.engines.environmental_engine import EnvironmentalEngine
from app.engines.energy_engine import EnergyEngine
from app.engines.agriculture_engine import AgricultureEngine
from app.engines.irrigation_engine import IrrigationEngine
from app.engines.climate_engine import ClimateEngine
from app.engines.carbon_engine import CarbonEngine

class SustainabilityPlanner:
    """
    Smart Sustainability Planner Engine.
    Synthesizes environmental, renewable energy, agricultural, water,
    and climate risk intelligence into a unified, actionable sustainability master plan.
    """
    def __init__(self):
        self.env = EnvironmentalEngine()
        self.energy = EnergyEngine()
        self.agri = AgricultureEngine()
        self.irrigation = IrrigationEngine()
        self.climate = ClimateEngine()
        self.carbon = CarbonEngine()

    async def generate_plan(
        self,
        lat: float,
        lon: float,
        available_area_ha: float = 15.0,
        energy_demand_kwh_yr: float = 75000.0,
        preferred_crops: List[str] = None,
    ) -> Dict[str, Any]:
        # 1. Run all engines concurrently for holistic location intelligence
        env_res = await self.env.analyze_location(lat, lon)
        solar_res = await self.energy.analyze_solar(lat, lon, available_area_m2=1500.0)
        agri_res = await self.agri.analyze_location(lat, lon, irrigation_available=True, selected_crop_names=preferred_crops)
        climate_res = await self.climate.analyze_climate_risks(lat, lon)

        top_crops = agri_res["recommended_crops"][:3]
        primary_crop = top_crops[0]["name"] if top_crops else "Wheat"
        primary_kc = top_crops[0].get("kc_mid", 1.15) if top_crops else 1.15

        irrig_res = self.irrigation.calculate_irrigation_schedule(
            crop_name=primary_crop,
            kc_mid=primary_kc,
            annual_et0_daily_mean=4.2,
            monthly_precip_mm={"JAN": 20, "JUN": 5, "ANN": env_res["metrics"]["annual_precipitation_mm"]},
            irrigation_method="drip",
            area_hectares=available_area_ha,
        )

        carbon_res = self.carbon.estimate_emissions(
            annual_electricity_kwh=energy_demand_kwh_yr,
            renewable_electricity_kwh=solar_res["annual_energy_production_kwh"],
            agricultural_area_ha=available_area_ha,
            crop_type=primary_crop,
        )

        # 2. Master Sustainability Index (0 - 100)
        sustainability_index = round(
            env_res["environmental_score"] * 0.25
            + (solar_res["capacity_factor_pct"] / 30.0 * 100.0) * 0.25
            + (100.0 - climate_res["overall_climate_risk_score"]) * 0.25
            + irrig_res["system_application_efficiency_pct"] * 0.25,
            1,
        )

        # 3. Phased Implementation Roadmap
        stages = [
            {
                "phase": "Phase 1: Foundation & Soil Preparation (Months 1 - 3)",
                "actions": [
                    "Conduct on-site soil core sampling for pH and organic matter verification.",
                    "Establish boundary tree windbreaks and access corridors.",
                    "Install digital water metering and soil moisture capacitance probes.",
                ],
                "milestone": "Site characterization & boundary infrastructure ready",
            },
            {
                "phase": "Phase 2: Renewable Energy & Clean Pumping (Months 4 - 6)",
                "actions": [
                    f"Procure and commission {solar_res['system_capacity_kw']:.0f} kWp solar PV array.",
                    "Integrate automated solar variable-frequency pump controllers.",
                    "Establish grid-tie net metering agreement or local battery buffer.",
                ],
                "milestone": f"{solar_res['annual_energy_production_mwh']:.1f} MWh/yr clean power operational",
            },
            {
                "phase": "Phase 3: High-Efficiency Drip Irrigation & Planting (Months 7 - 9)",
                "actions": [
                    f"Lay pressurized pressure-compensating drip lateral lines across {available_area_ha:.0f} ha.",
                    f"Sow primary recommended crop: {primary_crop}.",
                    "Implement localized fertigation injection system to optimize nutrient delivery.",
                ],
                "milestone": f"{irrig_res['water_savings_vs_traditional_flood_pct']}% water reduction target achieved",
            },
            {
                "phase": "Phase 4: Circular Biomass Valorization & Monitoring (Months 10 - 12)",
                "actions": [
                    "Construct farm-level aerobic composting windrows for crop residues.",
                    "Monitor satellite NDVI greenness trajectories across growing season.",
                    "Verify carbon offset and prepare annual sustainability ESG report.",
                ],
                "milestone": "Closed-loop circular farm ecosystem fully certified",
            },
        ]

        return {
            "project_title": f"Terra Integrated Sustainability Master Plan",
            "location_overview": env_res["location"],
            "sustainability_index": sustainability_index,
            "executive_summary": (
                f"Location demonstrates {env_res['climate_classification']['description']} with "
                f"{env_res['metrics']['annual_solar_radiation_kwh_m2']:.0f} kWh/m² annual solar potential and "
                f"{env_res['metrics']['annual_precipitation_mm']:.0f} mm precipitation. The optimal strategy pairs "
                f"a {solar_res['system_capacity_kw']:.0f} kW solar PV installation with precision drip irrigation "
                f"dedicated to {primary_crop}, yielding {carbon_res['reduction_opportunities'][0]['annual_avoidance_tco2e']} t CO2e annual avoidance."
            ),
            "pillars": {
                "renewable_energy": {
                    "recommended_system": f"{solar_res['system_capacity_kw']:.0f} kW Solar PV System",
                    "annual_generation_mwh": solar_res["annual_energy_production_mwh"],
                    "capacity_factor": f"{solar_res['capacity_factor_pct']}%",
                    "land_footprint_m2": solar_res["estimated_panel_area_m2"],
                },
                "agriculture": {
                    "primary_crop": primary_crop,
                    "crop_suitability_score": top_crops[0]["suitability_score"] if top_crops else 85.0,
                    "top_3_crops": top_crops,
                    "growth_cycle": top_crops[0]["growing_days"] if top_crops else "120 days",
                },
                "water_and_irrigation": {
                    "method": "Precision Drip Irrigation",
                    "annual_gross_water_demand_m3": irrig_res["total_annual_gross_water_m3"],
                    "application_efficiency": "90%",
                    "water_conserved_vs_flood_pct": f"{irrig_res['water_savings_vs_traditional_flood_pct']}%",
                },
                "climate_resilience": {
                    "climate_risk_level": climate_res["overall_risk_category"],
                    "key_vulnerability": "Heat stress & evaporative deficit during peak summer",
                    "primary_adaptation": climate_res["adaptation_recommendations"][0],
                },
                "carbon_footprint": {
                    "projected_gross_emissions_tco2e": carbon_res["total_emissions_tco2e"],
                    "offset_potential_tco2e": carbon_res["reduction_opportunities"][0]["annual_avoidance_tco2e"],
                    "intensity_tco2e_per_ha": carbon_res["carbon_intensity_per_hectare"],
                },
            },
            "implementation_stages": stages,
            "data_sources": [
                "NASA POWER Climatology (30-Year Solar/Wind/Precip)",
                "FAO-56 Penman-Monteith Evapotranspiration Framework",
                "IPCC AR6 WG3 Emission Coefficients",
                "Open-Meteo & OpenStreetMap Geocoding",
            ],
            "assumptions_and_limitations": [
                "Assumes continuous unshaded horizon for solar photovoltaic arrays.",
                "Crop suitability assumes adequate soil tillage and standard agronomic pest control.",
                "Water availability assumes local groundwater or canal rights match calculated volumetric demand.",
            ],
        }
