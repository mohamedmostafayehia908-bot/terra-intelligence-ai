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

    async def generate_studio_blueprint(
        self,
        lat: float,
        lon: float,
        project_type: str = "hybrid_agrisolar",
        area_hectares: float = 5.0,
        budget_usd: float = 45000.0,
        water_source: str = "drip_well",
        language: str = "en",
        preferred_crops: List[str] = None,
    ) -> Dict[str, Any]:
        """
        Generates a comprehensive feasibility, financial model, business model canvas,
        and 3-scenario comparison for Terra Project Studio.
        """
        plan = await self.generate_plan(
            lat=lat,
            lon=lon,
            available_area_ha=area_hectares,
            energy_demand_kwh_yr=max(25000.0, area_hectares * 4500.0),
            preferred_crops=preferred_crops,
        )

        # Engineering financial estimates based on project type & area
        solar_kw = max(10.0, round(area_hectares * 6.5, 1)) if project_type in ("solar_farm", "hybrid_agrisolar", "greenhouse") else round(area_hectares * 2.5, 1)
        if project_type == "solar_farm":
            solar_kw = round(area_hectares * 450.0, 0)

        solar_capex = round(solar_kw * 820.0, 0)
        irrigation_capex = 0.0 if project_type == "solar_farm" else round(area_hectares * 2200.0, 0)
        land_prep_capex = round(area_hectares * 650.0, 0)
        greenhouse_capex = round(area_hectares * 14000.0, 0) if project_type == "greenhouse" else 0.0

        total_capex = solar_capex + irrigation_capex + land_prep_capex + greenhouse_capex
        annual_opex = round(total_capex * 0.08 + area_hectares * 420.0, 0)

        # Estimated annual revenue
        crop_rev_per_ha = 4200.0 if project_type == "greenhouse" else (0.0 if project_type == "solar_farm" else 2850.0)
        solar_annual_kwh = solar_kw * 1750.0
        solar_rev_usd = round(solar_annual_kwh * 0.085, 0)
        crop_rev_usd = round(area_hectares * crop_rev_per_ha, 0)
        carbon_rev_usd = round(plan["pillars"]["carbon_footprint"]["offset_potential_tco2e"] * 18.0, 0)

        total_annual_revenue = crop_rev_usd + solar_rev_usd + carbon_rev_usd
        net_annual_cashflow = max(1200.0, total_annual_revenue - annual_opex)
        payback_years = round(total_capex / net_annual_cashflow, 1) if net_annual_cashflow > 0 else 9.9
        roi_pct = round((net_annual_cashflow / total_capex) * 100.0, 1) if total_capex > 0 else 0.0

        budget_fit_ratio = min(1.0, budget_usd / max(1.0, total_capex))
        technical_score = round(min(98.0, plan["sustainability_index"] * 0.85 + 14.0), 1)

        scenarios = [
            {
                "id": "conservative",
                "name": "Conservative / Phased Start" if language != "ar" else "السيناريو الاقتصادي (بداية مرحلية)",
                "capex_usd": round(total_capex * 0.55, 0),
                "annual_revenue_usd": round(total_annual_revenue * 0.62, 0),
                "payback_years": round((total_capex * 0.55) / max(1000.0, (total_annual_revenue * 0.62 - annual_opex * 0.6)), 1),
                "water_savings_pct": 35,
                "risk_level": "Low" if language != "ar" else "منخفض",
            },
            {
                "id": "balanced",
                "name": "Balanced Recommended" if language != "ar" else "السيناريو المتوازن (موصى به)",
                "capex_usd": total_capex,
                "annual_revenue_usd": total_annual_revenue,
                "payback_years": payback_years,
                "water_savings_pct": 48,
                "risk_level": "Moderate" if language != "ar" else "متوسط",
            },
            {
                "id": "high_tech",
                "name": "High-Tech Precision Scale" if language != "ar" else "السيناريو المتقدم (تقنيات ذكية)",
                "capex_usd": round(total_capex * 1.45, 0),
                "annual_revenue_usd": round(total_annual_revenue * 1.68, 0),
                "payback_years": round((total_capex * 1.45) / max(1000.0, (total_annual_revenue * 1.68 - annual_opex * 1.25)), 1),
                "water_savings_pct": 62,
                "risk_level": "Moderate-High" if language != "ar" else "متوسط إلى مرتفع",
            },
        ]

        return {
            "project_type": project_type,
            "area_hectares": area_hectares,
            "budget_usd": budget_usd,
            "budget_coverage_pct": round(budget_fit_ratio * 100.0, 1),
            "sustainability_index": plan["sustainability_index"],
            "technical_feasibility_score": technical_score,
            "financial_model": {
                "provenance": "Modeled Engineering Estimate (Requires local vendor quote verification)",
                "total_capex_usd": total_capex,
                "annual_opex_usd": annual_opex,
                "annual_revenue_usd": total_annual_revenue,
                "net_annual_cashflow_usd": net_annual_cashflow,
                "roi_pct": roi_pct,
                "payback_years": payback_years,
                "capex_breakdown": [
                    {"item": "Solar PV & Pumping", "amount_usd": solar_capex},
                    {"item": "Precision Drip Irrigation", "amount_usd": irrigation_capex},
                    {"item": "Land Prep & Soil Conditioning", "amount_usd": land_prep_capex},
                    {"item": "Protected Greenhouse Structure", "amount_usd": greenhouse_capex},
                ],
                "revenue_streams": [
                    {"stream": "Agricultural Produce Sales", "amount_usd": crop_rev_usd},
                    {"stream": "Solar Energy Generation / Savings", "amount_usd": solar_rev_usd},
                    {"stream": "Carbon Credits & Biomass Valorization", "amount_usd": carbon_rev_usd},
                ],
            },
            "business_model": {
                "executive_summary": plan["executive_summary"],
                "primary_crop": plan["pillars"]["agriculture"]["primary_crop"],
                "recommended_solar_kw": solar_kw,
                "water_demand_m3_yr": plan["pillars"]["water_and_irrigation"]["annual_gross_water_demand_m3"],
                "climate_risk_level": plan["pillars"]["climate_resilience"]["climate_risk_level"],
                "key_partners": ["Local Agritech Suppliers", "Solar EPC Contractor", "Regional Produce Off-takers"],
                "implementation_stages": plan["implementation_stages"],
            },
            "scenarios": scenarios,
            "location_overview": plan["location_overview"],
            "data_sources": plan["data_sources"],
        }
