# Terra Intelligence AI 🌍⚡🌱

> **Global AI-Powered Environmental Intelligence & Sustainability Platform**

Terra Intelligence AI transforms complex geospatial data, satellite observations, mathematical physical models, and machine learning into understandable, actionable sustainability and land-use decisions.

---

## 🌟 Core Modules & Capabilities

1. **Global Location Intelligence**: Interactive global map (Leaflet, OpenStreetMap, Esri World Imagery), reverse geocoding, elevation lookup, and polygon boundary area calculation.
2. **Environmental Intelligence Engine**: Multi-variable climatology synthesis (NASA POWER 30-year observations + Open-Meteo), Köppen-Geiger climate classification, and composite environmental scoring.
3. **Renewable Energy Intelligence**:
   - **Solar Photovoltaics**: Physics-based annual energy production ($E = A \cdot r \cdot H \cdot PR$), monthly GHI distribution, capacity factor, and required panel surface area.
   - **Wind Energy**: Power law extrapolation to hub heights, Weibull wind distribution estimation, and IEC wind power class rating.
   - **Hybrid Systems**: Solar + Wind + Battery complementarity analysis.
4. **Agricultural Intelligence & Global Crop Explorer**: Scientific crop suitability analysis based on thermal limits, precipitation, and growing days for 32+ global crops with FAO reference parameters.
5. **Plant Health Intelligence**: Foliar symptom detection pipeline (chlorosis, necrosis, leaf spots) with AI computer vision explanation and agricultural management recommendations.
6. **Smart Irrigation & Water Intelligence**: Reference Evapotranspiration ($ET_0$) via the scientific **FAO-56 Penman-Monteith equation**, crop evapotranspiration ($ET_c = K_c \cdot ET_0$), water stress index, and drought risk.
7. **Satellite & Remote Sensing**: Earth observation tracking, Sentinel-2 / Landsat metadata integration, and NDVI / vegetation greenness calculation.
8. **Climate Risk Intelligence**: IPCC AR6 aligned risk classification for heat stress, drought, precipitation variability, and extreme weather.
9. **Land Intelligence & Environmental Digital Twin**: Area calculations, slope/elevation terrain analysis, and interactive "What-If" parameter simulation.
10. **Carbon Footprint & Waste-to-Resource**: IPCC AR6 emission factors for energy and FAO agricultural emissions, plus crop residue valorization (compost, biochar, bioenergy).
11. **Terra AI Assistant**: Multi-provider conversational AI (OpenAI GPT-4o, Google Gemini, Anthropic Claude) grounded in live location context, with an offline scientific rule-based fallback.
12. **Smart Sustainability Planner**: Multi-criteria synthesis planner that integrates all analytical modules into an actionable, phased sustainability roadmap.
13. **PDF Report Generator**: Professional executive report export generated with ReportLab.
14. **Multilingual & RTL Support**: Complete localization in **8 languages**: English, Arabic (with native RTL layout), Spanish, French, German, Simplified Chinese, Hindi, and Portuguese.
15. **Appearance Modes**: Dark Mode, Light Mode, and System Default.

---

## 🏗️ Architecture

```
terra-intelligence-ai/
├── backend/                  # FastAPI Python 3.11 Backend
│   ├── app/
│   │   ├── api/v1/          # 22 REST endpoint routers
│   │   ├── core/            # Config, Async DB, JWT Security, Middleware
│   │   ├── models/          # SQLAlchemy async models & PostGIS
│   │   ├── schemas/         # Pydantic v2 validation models
│   │   ├── engines/         # Scientific physics, ag & climate calculation engines
│   │   ├── integrations/    # NASA POWER, Open-Meteo, Nominatim, SoilGrids clients
│   │   ├── ai/              # Provider-agnostic LLM & plant vision diagnostic layer
│   │   ├── services/        # Business logic & ReportLab PDF generator
│   │   ├── data/            # 32+ scientific crop profiles (crops.json)
│   │   └── tests/           # Pytest test suite
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/                 # Next.js 14 + TypeScript + Tailwind CSS
│   ├── src/
│   │   ├── app/             # App Router pages (Map, Dashboard, 15 Modules, Reports)
│   │   ├── components/      # UI components, Leaflet Map, Recharts, RTL & Theme
│   │   ├── localization/    # 8 full language translation dictionaries
│   │   ├── services/        # Axios API client with automatic token injection
│   │   ├── stores/          # Zustand state store
│   │   └── types/           # Complete TypeScript type definitions
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml        # Orchestration (PostgreSQL/PostGIS, Redis, API, Web)
└── .env.example              # Environment variables template
```

---

## 🚀 Quick Start with Docker

```bash
# 1. Clone or navigate to the repository
cd terra-intelligence-ai

# 2. Copy the environment template
cp .env.example .env

# 3. Spin up all containers
docker compose up -d --build

# 4. Access the platforms:
# Frontend Web App:   http://localhost:3000
# Backend API Docs:   http://localhost:8000/docs
```

---

## 💻 Manual Development Setup

### Backend (Python 3.11+)
```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# Linux/macOS:
source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

### Frontend (Node.js 18+)
```bash
cd frontend
npm install
npm run dev
```

---

## 🗄️ Database Migrations (Alembic)

```bash
cd backend
alembic upgrade head
```

---

## 🛰️ Geospatial & Multispectral Engine

Terra Intelligence AI includes high-precision mathematical models for:
- **Multispectral Indices:** NDVI, EVI, NDWI, SAVI, NDRE, and pixel zonal statistics.
- **Geodesic Vector Math:** Haversine distance, perimeter, and WGS84 ellipsoidal polygon area calculations.

---

## 🚢 Kubernetes & Production Deployment

Production-ready Kubernetes manifests and Nginx reverse proxy configs are in `deploy/`:
```bash
kubectl apply -f deploy/k8s/namespace.yaml
kubectl apply -f deploy/k8s/
```

---

## 📚 Technical Documentation Directory

- **[System Architecture & Design](docs/architecture/system_design.md):** Architectural patterns, Mermaid flowcharts, and physical equations.
- **[Database Schema Reference](docs/database/schema_reference.md):** Complete PostGIS tables, ER diagram, and constraints.
- **[REST API Reference](docs/api/api_reference.md):** 22 API endpoint groups, parameters, and payloads.
- **[User & Operator Manual](docs/user_manual/user_guide.md):** End-to-end user journeys for farmers, renewable engineers, and planners.

---

## 🔒 Scientific Reliability & Data Quality Standards

Terra Intelligence AI adheres to strict data transparency:
- Every data point displays its pedigree: `Observed`, `Historical Climatology`, `Physical Model Estimate`, `Simulated Scenario`, or `User-Provided Input`.
- Physical models are explicitly documented (FAO-56 Penman-Monteith, IEA PVPS Solar, IEC Wind Standards).
- When real external data is unavailable, the system explicitly reports data unavailability rather than fabricating synthetic measurements.
