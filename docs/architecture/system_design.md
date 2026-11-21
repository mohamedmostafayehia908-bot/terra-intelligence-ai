# Terra Intelligence AI — System Architecture & Design Specification

## 1. Architectural Overview

Terra Intelligence AI is designed following microservice-ready modular monolith architecture principles with clean boundaries between presentation, physical simulation engines, geospatial data management, and artificial intelligence interfaces.

```mermaid
flowchart TD
    User([User / Browser])
    
    subgraph Presentation_Layer["Presentation Layer (Next.js 14 / TypeScript)"]
        UI[Responsive Tailwind UI & Leaflet GIS]
        State[Zustand Global State Store]
        I18n[8-Language Engine with RTL Support]
    end

    subgraph Gateway_Proxy["Gateway & Reverse Proxy"]
        Nginx[Nginx / Kubernetes Ingress]
    end

    subgraph Application_Layer["Application Layer (FastAPI / Python 3.11)"]
        API[FastAPI v1 Modular Routers]
        Auth[JWT Security & RBAC]
        TaskManager[Background Worker / Task Queue]
    end

    subgraph Scientific_Engines["Scientific & Physical Simulation Engines"]
        EnvEngine[Environmental Climatology Engine]
        EnergyEngine[Solar PV & Wind Hub Extrapolation]
        AgriEngine[Crop Suitability & FAO-56 Irrigation]
        WaterEngine[UNEP Aridity & Hydrologic Balance]
        CarbonEngine[IPCC AR6 Carbon Accounting]
        DigitalTwin[Coupled Multi-Scenario Simulator]
        Geospatial[Raster Multispectral & Vector Geodesic]
    end

    subgraph AI_Layer["AI & Machine Learning Layer"]
        AIAssistant[Terra AI Multi-Provider LLM & Offline Expert]
        VisionDiag[Spectral Colorimetry Plant Pathology]
    end

    subgraph Data_Layer["Data & Persistence Layer"]
        PG[(PostgreSQL 15 + PostGIS Spatial DB)]
        Redis[(Redis 7 Cache & Task State)]
        ExtAPIs[NASA POWER / Open-Meteo / SoilGrids / OSM]
    end

    User --> Nginx
    Nginx --> UI
    UI --> API
    API --> Auth
    API --> Scientific_Engines
    API --> AI_Layer
    Scientific_Engines --> ExtAPIs
    Scientific_Engines --> PG
    API --> PG
    API --> Redis
```

---

## 2. Scientific Integrity & Zero-Fabrication Guarantee (Part 25 Enforcement)

Every data payload emitted by the platform strictly annotates the provenance, methodology, and uncertainty level of each data point:

1. **Direct Measurements (`Observed Data`):** Ground meteorological stations, direct satellite radiometer captures, or user-calibrated sensors.
2. **Physical Model Estimates (`Physical Model Estimate`):** Equations derived from peer-reviewed scientific literature (e.g., FAO-56 Penman-Monteith reference evapotranspiration, power law wind shear extrapolation to 80m hub height, solar PV photovoltaic yield).
3. **Simulated Scenarios (`Simulated Scenario`):** Digital Twin projections under hypothetical climate stress (e.g., $+2^\circ\text{C}$ temperature, $-20\%$ precipitation).
4. **User-Provided Inputs (`User-Provided Input`):** Local farm boundaries, custom crop yields, or local electricity tariff rates.

### Strict Transparency Principle
Under no circumstances are simulated data presented as real-time sensor measurements. Market intelligence strictly documents that spot prices are volatile local commodities, prohibiting automated synthetic pricing without authentic ground-truthed exchange data.

---

## 3. Core Scientific Formulations

### 3.1 Solar Photovoltaic Generation Yield
$$E = A \cdot r \cdot H \cdot PR$$
- $E$: Annual electrical energy generated ($\text{kWh}$)
- $A$: Total solar panel surface area ($\text{m}^2$)
- $r$: Panel efficiency rating ($\%$, typical monocrystalline: $20\%-22\%$)
- $H$: Annual cumulative global horizontal irradiance on tilted surface ($\text{kWh}/\text{m}^2/\text{year}$)
- $PR$: Performance ratio factor ($\approx 0.78$, accounting for inverter clipping, dust soiling, cable losses, and cell thermal derating)

### 3.2 Wind Turbine Hub Height Extrapolation (Power Law)
$$v(z) = v_{\text{ref}} \cdot \left(\frac{z}{z_{\text{ref}}}\right)^\alpha$$
- $v(z)$: Extrapolated wind velocity at turbine hub height $z = 80\,\text{m}$
- $v_{\text{ref}}$: Measured velocity at reference anemometer height $z_{\text{ref}} = 10\,\text{m}$
- $\alpha$: Surface roughness shear exponent ($\alpha \approx 0.143$ for open grassland/neutral atmosphere)

### 3.3 FAO-56 Penman-Monteith Evapotranspiration ($ET_0$)
$$ET_0 = \frac{0.408\Delta(R_n - G) + \gamma \frac{900}{T+273} u_2 (e_s - e_a)}{\Delta + \gamma(1 + 0.34 u_2)}$$
Where:
- $R_n$: Net radiation at the crop surface ($\text{MJ}/\text{m}^2/\text{day}$)
- $G$: Soil heat flux density ($\text{MJ}/\text{m}^2/\text{day}$)
- $T$: Mean daily air temperature at $2\,\text{m}$ height ($^\circ\text{C}$)
- $u_2$: Wind speed at $2\,\text{m}$ height ($\text{m}/\text{s}$)
- $e_s - e_a$: Saturation vapor pressure deficit ($\text{kPa}$)
- $\Delta$: Slope of the saturation vapor pressure curve ($\text{kPa}/^\circ\text{C}$)
- $\gamma$: Psychrometric constant ($\text{kPa}/^\circ\text{C}$)

### 3.4 UNEP Aridity Index
$$\text{AI} = \frac{P}{\text{PET}}$$
- $\text{AI} < 0.05$: Hyper-Arid
- $0.05 \le \text{AI} < 0.20$: Arid
- $0.20 \le \text{AI} < 0.50$: Semi-Arid
- $0.50 \le \text{AI} < 0.65$: Dry Sub-Humid
- $\text{AI} \ge 0.65$: Humid
