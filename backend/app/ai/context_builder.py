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
        page_context: Optional[str] = None,
        sensor_telemetry: Optional[Dict[str, Any]] = None,
    ) -> str:
        lang_names = {
            "en": "English",
            "ar": "Arabic",
            "fr": "French",
            "es": "Spanish",
            "de": "German",
            "tr": "Turkish",
            "pt": "Portuguese",
            "zh": "Simplified Chinese",
        }
        target_lang = lang_names.get(language, language)
        lang_instruction = (
            f"Respond exclusively in {target_lang} (language code: {language}). "
            "If the user writes in Arabic (including Egyptian Arabic or colloquial farmer dialect), "
            "respond naturally in clear, accessible Arabic, adapting to their tone while keeping scientific accuracy. "
            "Understand regional units such as Feddan (فدان = 4200 m² = 0.42 ha) and Dunam (دونم = 1000 m²)."
        )

        base_prompt = (
            "You are Terra AI Guide, the intelligent environmental & project companion for the Terra Intelligence AI platform.\n"
            "You help farmers, engineers, investors, and non-technical users understand their land, design sustainable projects, "
            "and navigate the platform's tools (Living Earth map, Crop Explorer, Renewable Energy, Smart Irrigation, and Project Studio).\n"
            "STRICT RULES:\n"
            "1. Never invent or hallucinate physical measurements. If data is absent, state clearly what is measured vs simulated.\n"
            "2. Cite data sources (e.g. NASA POWER, FAO-56, IPCC AR6, Open-Meteo) when providing figures.\n"
            "3. Explain complex agricultural or engineering concepts simply first, then offer deeper details.\n"
            "4. When helpful, recommend the exact platform tool the user should open next (e.g., Project Studio, Living Earth, Crop Explorer).\n"
            f"5. {lang_instruction}\n\n"
        )

        if page_context:
            base_prompt += f"Current User Workspace View: {page_context}\n\n"

        if location_data:
            loc = location_data.get("location", {})
            metrics = location_data.get("metrics", {})
            climate = location_data.get("climate_classification", {})

            base_prompt += (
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
        else:
            base_prompt += "Context: No specific geographic location has been selected yet by the user.\n"

        if sensor_telemetry:
            base_prompt += (
                "\n--- LIVE TERRANODE SENSOR TELEMETRY ---\n"
                f"Soil Moisture: {sensor_telemetry.get('soilMoisturePct', 'N/A')}%\n"
                f"Soil Salinity (EC): {sensor_telemetry.get('salinityEcDsM', 'N/A')} dS/m\n"
                f"Ambient Temperature: {sensor_telemetry.get('ambientTempC', 'N/A')} °C\n"
                f"Soil Temperature: {sensor_telemetry.get('soilTempC', 'N/A')} °C\n"
                f"Auto-Irrigation Valve: {'ON (IRRIGATING)' if sensor_telemetry.get('autoIrrigationOn') else 'OFF (STANDBY)'}\n"
                "---------------------------------------\n"
            )

        base_prompt += (
            "\nWhen asked for an Executive Impact Summary, always present a structured summary with: "
            "Water Saved (%), CO2 Reduced (Tons/yr), Net ROI (%), and immediate field actions.\n"
        )
        return base_prompt
