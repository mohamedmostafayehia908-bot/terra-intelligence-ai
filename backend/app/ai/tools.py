import json
import logging
from typing import Dict, Any, List

from app.engines.environmental_engine import EnvironmentalEngine
from app.engines.climate_engine import ClimateEngine
from app.engines.sustainability_planner import SustainabilityPlanner
from app.integrations.planetary_computer import PlanetaryComputerClient
from app.engines.agriculture_engine import AgricultureEngine
from app.engines.energy_engine import EnergyEngine
from app.engines.irrigation_engine import IrrigationEngine
from app.engines.carbon_engine import CarbonEngine

logger = logging.getLogger(__name__)

_env_engine = EnvironmentalEngine()
_climate_engine = ClimateEngine()
_planner = SustainabilityPlanner()
_sat_client = PlanetaryComputerClient()
_agri_engine = AgricultureEngine()
_energy_engine = EnergyEngine()
_irrigation_engine = IrrigationEngine()
_carbon_engine = CarbonEngine()

TERRA_TOOL_DECLARATIONS: List[Dict[str, Any]] = [
    {
        "name": "get_location_analysis",
        "description": "Retrieve real NASA POWER climatology, Koppen climate classification, elevation, and soil profile for coordinates.",
        "parameters": {
            "type": "object",
            "properties": {
                "latitude": {"type": "number", "description": "Latitude in decimal degrees"},
                "longitude": {"type": "number", "description": "Longitude in decimal degrees"},
            },
            "required": ["latitude", "longitude"],
        },
    },
    {
        "name": "get_satellite_ndvi",
        "description": "Query real Sentinel-2 L2A or Landsat-9 satellite observations and compute pixel-level NDVI = (NIR - Red)/(NIR + Red).",
        "parameters": {
            "type": "object",
            "properties": {
                "latitude": {"type": "number"},
                "longitude": {"type": "number"},
                "collection": {"type": "string", "enum": ["sentinel-2-l2a", "landsat-c2-l2"]},
            },
            "required": ["latitude", "longitude"],
        },
    },
    {
        "name": "get_climate_risk",
        "description": "Analyze extreme heat, drought exposure, water stress, and CMIP6 climate projections for a location.",
        "parameters": {
            "type": "object",
            "properties": {
                "latitude": {"type": "number"},
                "longitude": {"type": "number"},
            },
            "required": ["latitude", "longitude"],
        },
    },
    {
        "name": "search_crops",
        "description": "Evaluate agricultural crop suitability for a location based on temperature, rainfall, and soil pH.",
        "parameters": {
            "type": "object",
            "properties": {
                "latitude": {"type": "number"},
                "longitude": {"type": "number"},
                "irrigation_available": {"type": "boolean"},
            },
            "required": ["latitude", "longitude"],
        },
    },
    {
        "name": "calculate_project_feasibility",
        "description": "Calculate CAPEX, OPEX, ROI, payback years, and 3 scenarios for an agricultural or solar project.",
        "parameters": {
            "type": "object",
            "properties": {
                "latitude": {"type": "number"},
                "longitude": {"type": "number"},
                "project_type": {
                    "type": "string",
                    "enum": ["hybrid_agrisolar", "agriculture", "solar_farm", "greenhouse", "irrigation"],
                },
                "area_hectares": {"type": "number"},
                "budget_usd": {"type": "number"},
            },
            "required": ["latitude", "longitude"],
        },
    },
    {
        "name": "analyze_renewable_energy",
        "description": "Calculate solar PV yield, wind power capacity factor, and hybrid energy feasibility for a location.",
        "parameters": {
            "type": "object",
            "properties": {
                "latitude": {"type": "number"},
                "longitude": {"type": "number"},
                "available_area_m2": {"type": "number"},
            },
            "required": ["latitude", "longitude"],
        },
    },
    {
        "name": "analyze_irrigation",
        "description": "Compute FAO-56 Penman-Monteith crop irrigation water demand and drip water savings.",
        "parameters": {
            "type": "object",
            "properties": {
                "crop_name": {"type": "string"},
                "irrigation_method": {"type": "string", "enum": ["drip", "sprinkler", "flood"]},
                "area_hectares": {"type": "number"},
            },
            "required": ["crop_name"],
        },
    },
    {
        "name": "estimate_carbon_footprint",
        "description": "Estimate agricultural and energy carbon emissions (tCO2e) and reduction opportunities.",
        "parameters": {
            "type": "object",
            "properties": {
                "annual_electricity_kwh": {"type": "number"},
                "renewable_electricity_kwh": {"type": "number"},
                "agricultural_area_ha": {"type": "number"},
                "crop_type": {"type": "string"},
            },
            "required": [],
        },
    },
]


async def execute_terra_tool(name: str, args: Dict[str, Any]) -> str:
    try:
        lat = float(args.get("latitude", 30.0444))
        lon = float(args.get("longitude", 31.2357))

        if name == "get_location_analysis":
            res = await _env_engine.analyze_location(lat, lon)
            compact = {
                "location": res.get("location"),
                "climate_classification": res.get("climate_classification"),
                "metrics": res.get("metrics"),
                "soil_profile": {
                    k: res.get("soil_profile", {}).get(k)
                    for k in ("soil_ph", "texture_class", "data_available", "source")
                },
            }
            return json.dumps(compact)

        if name == "get_satellite_ndvi":
            col = args.get("collection", "sentinel-2-l2a")
            res = await _sat_client.search_and_analyze(lat, lon, collection=col, limit=4)
            compact = {
                "data_available": res.get("data_available"),
                "satellite_platform": res.get("satellite_platform"),
                "latest_observation": res.get("latest_observation"),
                "ndvi_statistics": res.get("ndvi_statistics"),
                "message": res.get("message"),
            }
            return json.dumps(compact)

        if name == "get_climate_risk":
            res = await _climate_engine.analyze_climate_risks(lat, lon)
            compact = {
                "overall_climate_risk_score": res.get("overall_climate_risk_score"),
                "overall_risk_category": res.get("overall_risk_category"),
                "hazards": res.get("hazards"),
                "cmip6_projection": res.get("cmip6_projection"),
                "provenance_breakdown": res.get("provenance_breakdown"),
            }
            return json.dumps(compact)

        if name == "search_crops":
            irrig = bool(args.get("irrigation_available", True))
            res = await _agri_engine.analyze_location(lat, lon, irrigation_available=irrig)
            compact = {
                "recommended_crops": res.get("recommended_crops", [])[:5],
            }
            return json.dumps(compact)

        if name == "calculate_project_feasibility":
            res = await _planner.generate_studio_blueprint(
                lat=lat,
                lon=lon,
                project_type=args.get("project_type", "hybrid_agrisolar"),
                area_hectares=float(args.get("area_hectares", 5.0)),
                budget_usd=float(args.get("budget_usd", 45000.0)),
            )
            compact = {
                "technical_feasibility_score": res.get("technical_feasibility_score"),
                "sustainability_index": res.get("sustainability_index"),
                "financial_model": res.get("financial_model"),
                "scenarios": res.get("scenarios"),
            }
            return json.dumps(compact)

        if name == "analyze_renewable_energy":
            area_m2 = float(args.get("available_area_m2", 1500.0))
            solar = await _energy_engine.analyze_solar(lat, lon, available_area_m2=area_m2)
            wind = await _energy_engine.analyze_wind(lat, lon)
            return json.dumps({"solar": solar, "wind": wind})

        if name == "analyze_irrigation":
            res = _irrigation_engine.calculate_irrigation_schedule(
                crop_name=args.get("crop_name", "Wheat"),
                irrigation_method=args.get("irrigation_method", "drip"),
                area_hectares=float(args.get("area_hectares", 5.0)),
            )
            return json.dumps(res)

        if name == "estimate_carbon_footprint":
            res = _carbon_engine.estimate_emissions(
                annual_electricity_kwh=float(args.get("annual_electricity_kwh", 50000.0)),
                renewable_electricity_kwh=float(args.get("renewable_electricity_kwh", 0.0)),
                agricultural_area_ha=float(args.get("agricultural_area_ha", 10.0)),
                crop_type=args.get("crop_type", "Wheat"),
            )
            return json.dumps(res)

        return json.dumps({"error": f"Unknown tool: {name}"})
    except Exception as e:
        logger.warning(f"Terra tool {name} execution error: {type(e).__name__}: {e}")
        return json.dumps({"error": f"Tool execution failed: {type(e).__name__}"})
