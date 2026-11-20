export interface User {
  id: string;
  email: string;
  username: string;
  full_name?: string;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
}

export interface UserPreferences {
  language: string; // en, ar, es, fr, de, zh, hi, pt
  theme: string;    // dark, light, system
  units_system: string; // metric, imperial
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  status: string;
  is_public: boolean;
  created_at: string;
  updated_at: string;
}

export interface LocationProfile {
  location: {
    latitude: number;
    longitude: number;
    display_name: string;
    country: string;
    region: string;
    city?: string;
    elevation_m: number;
  };
  climate_classification: {
    code: string;
    description: string;
    methodology: string;
  };
  environmental_score: number;
  metrics: {
    annual_mean_temperature_c: number;
    annual_precipitation_mm: number;
    annual_solar_radiation_kwh_m2: number;
    annual_mean_wind_speed_ms: number;
    elevation_meters: number;
  };
  monthly_profiles: {
    temperature_c: Record<string, number>;
    precipitation_mm_day: Record<string, number>;
    solar_radiation_kwh_m2_day: Record<string, number>;
    wind_speed_ms: Record<string, number>;
    relative_humidity_pct: Record<string, number>;
  };
  data_quality: {
    status: string;
    sources: string[];
    assumptions: string;
    limitations: string;
  };
}

export interface SolarAnalysisResult {
  technology: string;
  annual_ghi_kwh_m2: number;
  daily_mean_ghi_kwh_m2: number;
  system_capacity_kw: number;
  estimated_panel_area_m2: number;
  annual_energy_production_kwh: number;
  annual_energy_production_mwh: number;
  capacity_factor_pct: number;
  resource_classification: string;
  monthly_energy_kwh: Record<string, number>;
  assumptions: string[];
  data_quality: string;
}

export interface WindAnalysisResult {
  technology: string;
  hub_height_m: number;
  mean_wind_speed_10m_ms: number;
  mean_wind_speed_hub_ms: number;
  wind_power_density_w_m2: number;
  capacity_factor_pct: number;
  iec_wind_class: string;
  annual_energy_per_mw_mwh: number;
  monthly_wind_speed_hub_ms: Record<string, number>;
  assumptions: string[];
  data_quality: string;
}

export interface Crop {
  name: string;
  scientific_name: string;
  family?: string;
  category: string;
  temp_min: number;
  temp_optimal_min: number;
  temp_optimal_max: number;
  temp_max: number;
  water_min_mm: number;
  water_optimal_min_mm: number;
  water_optimal_max_mm: number;
  water_max_mm: number;
  soil_ph_min: number;
  soil_ph_max: number;
  growing_days_min: number;
  growing_days_max: number;
  description: string;
  suitable_regions: string[];
}

export interface EvaluatedCrop {
  name: string;
  scientific_name: string;
  family?: string;
  category: string;
  suitability_score: number;
  suitability_level: string;
  limiting_factors: string[];
  favorable_factors: string[];
  growing_days: string;
  water_requirement_mm: string;
  kc_mid: number;
}

export interface PlantHealthResult {
  condition_detected: string;
  confidence_score: number;
  spectral_metrics?: {
    healthy_green_pct: number;
    chlorosis_yellow_pct: number;
    necrosis_brown_pct: number;
    image_resolution: string;
  };
  symptoms: string[];
  possible_causes: string[];
  management_recommendations: string[];
  model_version: string;
  scientific_disclaimer: string;
  file_name?: string;
}

export interface SustainabilityPlan {
  project_title: string;
  location_overview: {
    display_name: string;
    latitude: number;
    longitude: number;
  };
  sustainability_index: number;
  executive_summary: string;
  pillars: {
    renewable_energy: any;
    agriculture: any;
    water_and_irrigation: any;
    climate_resilience: any;
    carbon_footprint: any;
  };
  implementation_stages: Array<{
    phase: string;
    actions: string[];
    milestone: string;
  }>;
  data_sources: string[];
  assumptions_and_limitations: string[];
}
