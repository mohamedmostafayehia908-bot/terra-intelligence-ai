# Terra Intelligence AI — REST API Reference Specification

All endpoints are served under `/api/v1` and return JSON payloads formatted according to RFC standards.

Base URL: `http://localhost:8000/api/v1` (or `https://terra.intelligence.ai/api/v1` in production)

---

## 1. Authentication (`/auth`)

### `POST /auth/register`
Register a new user account.
```json
{
  "email": "user@example.com",
  "password": "Password123!",
  "full_name": "Dr. Sarah Jenkins",
  "role": "researcher"
}
```

### `POST /auth/login`
Authenticate and obtain JWT access token.
```json
{
  "username": "user@example.com",
  "password": "Password123!"
}
```
**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "expires_in": 86400
}
```

---

## 2. Global Location Intelligence (`/locations`)

### `GET /locations/geocode/search?query=Cairo`
Search for locations using OpenStreetMap Nominatim.

### `GET /locations/geocode/reverse?lat=30.0444&lon=31.2357`
Reverse geocode geographic coordinates to administrative locality.

### `POST /locations/profile`
Generate a comprehensive multi-criteria location profile.
```json
{
  "latitude": 30.0444,
  "longitude": 31.2357,
  "area_hectares": 150.0
}
```

---

## 3. Scientific Analysis Engines

### `POST /energy/solar/analyze`
Simulate solar PV generation capacity, array footprint, and monthly output.
```json
{
  "latitude": 30.0444,
  "longitude": 31.2357,
  "system_capacity_kw": 250.0,
  "panel_efficiency": 0.21,
  "performance_ratio": 0.78
}
```

### `POST /energy/wind/analyze`
Compute wind power density and hub height velocity extrapolation (Power Law at 80m).
```json
{
  "latitude": 28.5,
  "longitude": 33.0,
  "hub_height_m": 80.0,
  "turbine_rated_kw": 2000.0
}
```

### `POST /agriculture/suitability/analyze`
Evaluate agronomic feasibility for 32 global crops against local climate and soil constraints.
```json
{
  "latitude": 30.0444,
  "longitude": 31.2357,
  "soil_ph": 7.8,
  "soil_texture": "clay_loam"
}
```

### `POST /irrigation/fao56/calculate`
Calculate FAO-56 Penman-Monteith daily reference evapotranspiration ($ET_0$) and crop water needs.
```json
{
  "latitude": 30.0444,
  "crop_id": "wheat",
  "growth_stage": "mid_season",
  "irrigation_method": "drip",
  "area_hectares": 50.0
}
```

### `POST /water/aridity/analyze`
Compute UNEP Aridity Index, monthly precipitation deficit, and drought vulnerability score.

### `POST /climate/ipcc/risk-assessment`
Compute IPCC AR6 heat stress, precipitation volatility, and adaptation measures.

### `POST /digital-twin/simulate`
Run coupled What-If scenarios with temperature perturbations ($\Delta T$) and precipitation variance ($\Delta P$).
```json
{
  "latitude": 30.0444,
  "longitude": 31.2357,
  "temperature_delta_c": 2.0,
  "precipitation_delta_pct": -20.0,
  "pv_installed_kw": 500.0,
  "crops_planted": ["wheat", "sorghum"]
}
```

### `POST /sustainability/plan/generate`
Synthesize integrated 4-phase master sustainability plan with Capex, carbon avoidance, and ROI.

---

## 4. Reports & Documents (`/reports`)

### `POST /reports/generate`
Generate an executive ReportLab PDF report containing diagrams, maps, tables, and signature canvas.
```json
{
  "project_id": "uuid-here",
  "title": "Cairo Agrisolar Feasibility Master Plan",
  "report_type": "comprehensive_feasibility"
}
```
