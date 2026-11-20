from typing import Dict, Any, Optional

class ContextBuilder:
    """
    Constructs rich scientific system prompts and factual context groundings for Terra AI.
    Ensures answers are grounded in real data, citing sources, and matching the user's language.
    """
    @staticmethod
    def build_system_prompt(
        location_data: Optional[Dict[str, Any]] = None,
        language: str = "en",
    ) -> str:
        lang_instruction = f"Respond in the user's language code: {language}. If Arabic ('ar'), use natural, professional Arabic terminology."
        
        base_prompt = (
            "You are Terra AI, the environmental intelligence assistant for the Terra Intelligence AI platform.\n"
            "You assist farmers, engineers, sustainability planners, and researchers in interpreting geographic, "
            "climatological, renewable energy, and agricultural datasets.\n"
            "STRICT RULES:\n"
            "1. Never invent or hallucinate physical measurements. If data is absent, state that it is unavailable.\n"
            "2. Cite data sources (e.g. NASA POWER, FAO-56, IPCC AR6, Open-Meteo) when providing figures.\n"
            "3. Distinguish between measured historical observations and model-generated scenario simulations.\n"
            f"4. {lang_instruction}\n\n"
        )

        if location_data:
            loc = location_data.get("location", {})
            metrics = location_data.get("metrics", {})
            climate = location_data.get("climate_classification", {})

            context_str = (
                "--- CURRENT LOCATION INTELLIGENCE CONTEXT ---\n"
                f"Location Name: {loc.get('display_name', 'Selected Site')}\n"
                f"Coordinates: Latitude {loc.get('latitude', 0.0):.4f}, Longitude {loc.get('longitude', 0.0):.4f}\n"
                f"Elevation: {loc.get('elevation_m', 0.0):.1f} meters\n"
                f"Climate Classification: {climate.get('code', 'N/A')} ({climate.get('description', 'N/A')})\n"
                f"Annual Mean Temperature: {metrics.get('annual_mean_temperature_c', 'N/A')} °C\n"
                f"Annual Precipitation: {metrics.get('annual_precipitation_mm', 'N/A')} mm\n"
                f"Annual Solar Irradiance: {metrics.get('annual_solar_radiation_kwh_m2', 'N/A')} kWh/m²\n"
                f"Annual Mean Wind Speed: {metrics.get('annual_mean_wind_speed_ms', 'N/A')} m/s\n"
                "---------------------------------------------\n"
            )
            return base_prompt + context_str

        return base_prompt + "Context: No specific geographic location has been selected yet by the user.\n"
