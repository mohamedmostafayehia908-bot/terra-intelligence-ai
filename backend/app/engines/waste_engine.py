from typing import Dict, Any

class WasteToResourceEngine:
    """
    Waste-to-Resource & Biomass Valorization Engine.
    Computes agricultural crop residue yields (straw, stover, prunings),
    compost potential, biochar yield, and bioenergy conversion possibilities.
    """
    # Residue-to-Product Ratio (RPR) and Heating Value (MJ/kg dry matter)
    RESIDUE_DATA = {
        "wheat": {"rpr": 1.3, "moisture": 0.15, "lhv_mj_kg": 17.2, "name": "Wheat Straw"},
        "maize": {"rpr": 1.2, "moisture": 0.20, "lhv_mj_kg": 17.5, "name": "Corn Stover"},
        "rice": {"rpr": 1.4, "moisture": 0.18, "lhv_mj_kg": 15.1, "name": "Rice Husk / Straw"},
        "barley": {"rpr": 1.2, "moisture": 0.15, "lhv_mj_kg": 17.0, "name": "Barley Straw"},
        "cotton": {"rpr": 2.5, "moisture": 0.22, "lhv_mj_kg": 16.5, "name": "Cotton Stalks"},
        "sugarcane": {"rpr": 0.3, "moisture": 0.50, "lhv_mj_kg": 9.5, "name": "Sugarcane Bagasse"},
        "olive": {"rpr": 0.4, "moisture": 0.25, "lhv_mj_kg": 18.0, "name": "Olive Pomace & Prunings"},
    }

    def analyze_crop_waste(
        self,
        crop_type: str = "wheat",
        crop_grain_yield_tonnes: float = 80.0,
        area_ha: float = 20.0,
    ) -> Dict[str, Any]:
        key = crop_type.lower()
        matched_key = "wheat"
        for k in self.RESIDUE_DATA:
            if k in key:
                matched_key = k
                break

        crop_info = self.RESIDUE_DATA[matched_key]
        rpr = crop_info["rpr"]
        lhv = crop_info["lhv_mj_kg"]

        # Total fresh residue generated
        total_residue_tonnes = round(crop_grain_yield_tonnes * rpr, 1)
        
        # Sustainable harvest limit (leave 30% for soil organic carbon & erosion protection)
        available_residue_tonnes = round(total_residue_tonnes * 0.70, 1)

        # 1. Bioenergy Potential (Direct Combustion or Pelletization)
        # Energy (GJ) = tonnes * 1000 kg * LHV (MJ/kg) / 1000
        bioenergy_gj = round(available_residue_tonnes * lhv, 1)
        bioenergy_mwh_thermal = round(bioenergy_gj / 3.6, 1)

        # 2. Aerobic Composting Potential
        # 1 tonne biomass yields ~ 0.45 tonne finished organic compost humus
        finished_compost_tonnes = round(available_residue_tonnes * 0.45, 1)
        npk_nitrogen_kg = round(finished_compost_tonnes * 14.0, 1) # ~1.4% N content

        # 3. Biochar Pyrolysis Potential
        # 1 tonne dry biomass yields ~ 0.30 tonne stable recalcitrant biochar
        biochar_tonnes = round(available_residue_tonnes * 0.30, 1)
        soil_co2e_sequestered_tco2e = round(biochar_tonnes * 2.2, 1) # ~2.2 tCO2e per t biochar

        return {
            "crop_evaluated": crop_info["name"],
            "total_biomass_residue_tonnes": total_residue_tonnes,
            "sustainable_recoverable_residue_tonnes": available_residue_tonnes,
            "sustainable_field_retention_tonnes": round(total_residue_tonnes * 0.30, 1),
            "valorization_pathways": {
                "composting": {
                    "yield_tonnes": finished_compost_tonnes,
                    "estimated_organic_nitrogen_kg": npk_nitrogen_kg,
                    "benefit": "Enriches soil microbial diversity and increases water-holding capacity.",
                },
                "biochar_pyrolysis": {
                    "yield_tonnes": biochar_tonnes,
                    "permanent_soil_sequestration_tco2e": soil_co2e_sequestered_tco2e,
                    "benefit": "Permanent century-scale recalcitrant soil carbon sink, enhances cation exchange capacity.",
                },
                "bioenergy_pellets": {
                    "thermal_energy_gj": bioenergy_gj,
                    "thermal_energy_mwh": bioenergy_mwh_thermal,
                    "benefit": "Clean thermal energy replacement for fossil fuel drying or heating.",
                },
            },
            "fao_source_reference": "FAO Bioenergy and Food Security (BEFS) Residue Assessment Methodology",
        }
