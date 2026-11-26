from urllib.parse import quote
from app.engines.irrigation_engine import IrrigationEngine
from app.engines.carbon_engine import CarbonEngine
from app.api.v1.endpoints.crops import load_crops


def test_crops_dataset_integrity():
    crops = load_crops()
    assert isinstance(crops, list)
    assert len(crops) == 40
    required_keys = {
        "name",
        "scientific_name",
        "category",
        "temp_min",
        "temp_max",
        "water_min_mm",
        "soil_ph_min",
        "soil_ph_max",
    }
    for crop in crops:
        assert required_keys.issubset(crop.keys())


def test_irrigation_engine_fao56():
    engine = IrrigationEngine()
    monthly_precip = {
        "JAN": 5.0, "FEB": 4.0, "MAR": 3.0, "APR": 1.0,
        "MAY": 0.5, "JUN": 0.0, "JUL": 0.0, "AUG": 0.0,
        "SEP": 0.5, "OCT": 2.0, "NOV": 4.0, "DEC": 5.0,
    }
    res = engine.calculate_irrigation_schedule(
        crop_name="Wheat",
        kc_mid=1.15,
        annual_et0_daily_mean=4.3,
        monthly_precip_mm=monthly_precip,
        irrigation_method="drip",
        area_hectares=15.0,
    )
    assert res["system_application_efficiency_pct"] == 90.0
    assert res["total_annual_gross_water_m3"] > 0
    assert len(res["monthly_schedule"]) == 12


def test_carbon_engine_ghg_protocol():
    engine = CarbonEngine()
    res = engine.estimate_emissions(
        annual_electricity_kwh=60000,
        renewable_electricity_kwh=40000,
        diesel_liters=2500,
        nitrogen_fertilizer_kg=1200,
        agricultural_area_ha=20.0,
        crop_type="Wheat",
    )
    assert res["total_emissions_tco2e"] > 0
    assert len(res["reduction_opportunities"]) >= 3


def test_ndvi_preview_expression_encoding():
    expr = quote("(B08-B04)/(B08+B04)", safe="()")
    assert "%2B" in expr
    assert "%2F" in expr
