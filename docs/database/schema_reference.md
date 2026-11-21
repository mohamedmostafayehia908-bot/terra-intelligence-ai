# Terra Intelligence AI — Database Schema Specification

This document provides a technical reference for the relational and geospatial PostgreSQL / PostGIS database schemas supporting Terra Intelligence AI.

## Entity Relationship Overview

```mermaid
erDiagram
    USERS ||--|| USER_PROFILES : has
    USERS ||--|| USER_PREFERENCES : configures
    USERS ||--o{ LOCATIONS : creates
    USERS ||--o{ PROJECTS : owns
    USERS ||--o{ REPORTS : generates
    USERS ||--o{ NOTIFICATIONS : receives
    USERS ||--o{ AI_CONVERSATIONS : consults

    PROJECTS ||--o| LOCATIONS : references
    PROJECTS ||--o{ ENVIRONMENTAL_ANALYSES : contains
    PROJECTS ||--o{ ENERGY_ANALYSES : contains
    PROJECTS ||--o{ AGRICULTURE_ANALYSES : contains
    PROJECTS ||--o{ PLANT_HEALTH_ANALYSES : contains
    PROJECTS ||--o{ SATELLITE_ANALYSES : contains
    PROJECTS ||--o{ WATER_ANALYSES : contains
    PROJECTS ||--o{ CLIMATE_ANALYSES : contains
    PROJECTS ||--o{ SUSTAINABILITY_PLANS : synthesizes
    PROJECTS ||--o{ SCENARIO_COMPARISONS : tracks

    AI_CONVERSATIONS ||--o{ AI_MESSAGES : holds
```

---

## Table Specifications

### 1. `users`
Core user identity and authentication credentials.
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | VARCHAR(36) | PRIMARY KEY | UUID string |
| `email` | VARCHAR(255) | UNIQUE, NOT NULL, INDEX | Login email address |
| `hashed_password` | VARCHAR(255) | NOT NULL | Bcrypt password hash |
| `full_name` | VARCHAR(255) | NOT NULL | User's displayed legal name |
| `role` | VARCHAR(50) | NOT NULL, DEFAULT 'individual' | Role: admin, farmer, researcher, planner |
| `is_active` | BOOLEAN | NOT NULL, DEFAULT TRUE | Account state |
| `is_verified` | BOOLEAN | NOT NULL, DEFAULT FALSE | Email verification status |
| `created_at` | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Registration timestamp |
| `updated_at` | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Last update timestamp |

### 2. `locations`
Geographic points, parcels, and polygons.
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | VARCHAR(36) | PRIMARY KEY | UUID string |
| `user_id` | VARCHAR(36) | FOREIGN KEY (users.id) | Creator reference (nullable) |
| `name` | VARCHAR(255) | NOT NULL | Human-readable location title |
| `latitude` | FLOAT | NOT NULL | WGS84 Latitude (-90 to +90) |
| `longitude` | FLOAT | NOT NULL | WGS84 Longitude (-180 to +180) |
| `country` | VARCHAR(100) | NULL | ISO or full country name |
| `region` | VARCHAR(100) | NULL | Administrative subdivision/state |
| `elevation_m` | FLOAT | NULL | Meters above sea level |
| `area_hectares` | FLOAT | NULL | Parcel area in hectares |
| `boundary_geojson`| JSON | NULL | Polygons/MultiPolygons boundary rings |
| `soil_type` | VARCHAR(100) | NULL | Soil taxonomy / texture classification |
| `climate_zone` | VARCHAR(100) | NULL | Köppen-Geiger climate classification |
| `metadata` | JSON | NULL | Auxiliary sensor or surveyor metadata |

### 3. `crops`
Botanical and agronomic reference bounds for 32 global crops.
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | VARCHAR(36) | PRIMARY KEY | UUID string |
| `crop_id` | VARCHAR(100) | UNIQUE, NOT NULL | Standard identifier (e.g. `wheat`, `date_palm`) |
| `name` | VARCHAR(100) | NOT NULL | English common name |
| `scientific_name`| VARCHAR(150) | NULL | Latin binomial nomenclature |
| `category` | VARCHAR(50) | NOT NULL | Cereals, Fruits, Vegetables, Legumes, etc. |
| `data` | JSON | NOT NULL | Temperature bounds, rainfall, soil pH, Kc factors |

### 4. `sustainability_plans`
Multi-objective roadmap synthesizing renewable energy, agriculture, water, and circular waste.
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | VARCHAR(36) | PRIMARY KEY | UUID string |
| `project_id` | VARCHAR(36) | FOREIGN KEY (projects.id) | Linked project |
| `data` | JSON | NOT NULL | 4-phase milestone roadmap, Capex/Opex, ESG metrics |
| `created_at` | TIMESTAMPTZ | NOT NULL | Timestamp of generation |
