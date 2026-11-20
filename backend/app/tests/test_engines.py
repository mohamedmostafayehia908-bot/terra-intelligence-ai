import pytest
from app.engines.irrigation_engine import IrrigationEngine
from app.engines.carbon_engine import CarbonEngine
from app.engines.waste_engine import WasteToResourceEngine
from app.engines.environmental_engine import EnvironmentalEngine

def test_penman_monteith_calculation():
    engine = IrrigationEngine()
    # Test standard warm sunny conditions
    et0 = engine.calculate_et0_penman_monteith(
        t_mean=25.0,
        rh_mean=50.0,
        u2=2.5,
        solar_rad_mj_m2=22.0,
        elevation_m=100.0,
    )
    # Typical daily ET0 in such climate is between 4.0 and 7.0 mm/day
    assert 3.5 <= et0 <= 8.0, f"Expected ET0 in physical range, got {et0}"

def test_irrigation_schedule_efficiency():
    engine = IrrigationEngine()
    sched = engine.calculate_irrigation_schedule(
        crop_name="Wheat",
        kc_mid=1.15,
        annual_et0_daily_mean=4.5,
        monthly_precip_mm={"JAN": 10, "JUN": 0, "ANN": 250},
        irrigation_method="drip",
        area_hectares=10.0,
    )
    assert sched["system_application_efficiency_pct"] == 90.0
    assert sched["total_annual_gross_water_m3"] > 0
    assert sched["water_savings_vs_traditional_flood_pct"] > 40.0

def test_carbon_accounting_math():
    carbon = CarbonEngine()
    res = carbon.estimate_emissions(
        annual_electricity_kwh=10000.0,
        renewable_electricity_kwh=5000.0,
        diesel_liters=1000.0,
        nitrogen_fertilizer_kg=500.0,
        agricultural_area_ha=10.0,
        crop_type="Wheat",
    )
    # Net grid: 5000 kWh * 0.475 kg = 2.375 t
    # Diesel: 1000 L * 2.68 kg = 2.68 t
    # Fertilizer: 500 * 5.8 = 2.90 t
    # Total ~ 7.95 t
    assert 7.0 <= res["total_emissions_tco2e"] <= 9.0
    assert len(res["reduction_opportunities"]) == 3

def test_waste_to_resource_yields():
    waste = WasteToResourceEngine()
    res = waste.analyze_crop_waste("wheat", crop_grain_yield_tonnes=100.0, area_ha=25.0)
    # RPR of 1.3 gives 130 tonnes residue
    assert res["total_biomass_residue_tonnes"] == 130.0
    assert res["sustainable_recoverable_residue_tonnes"] == 91.0 # 70%
    assert res["valorization_pathways"]["composting"]["yield_tonnes"] > 0
