import asyncio
import os
import sys

# Ensure backend root is on sys.path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.core.database import AsyncSessionLocal, engine, Base
import app.models
from app.models.user import User, UserProfile, UserPreference
from app.models.data_source import DataSource
from app.models.location import Location
from app.core.security import get_password_hash

async def seed():
    print("Initializing database tables...", flush=True)
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSessionLocal() as session:
        # 1. Seed Admin User
        admin_email = "admin@terra-intelligence.ai"
        from sqlalchemy import select
        stmt = select(User).where(User.email == admin_email)
        res = await session.execute(stmt)
        if not res.scalar_one_or_none():
            print("Creating Admin User: admin@terra-intelligence.ai", flush=True)
            admin = User(
                email=admin_email,
                username="terra_admin",
                hashed_password=get_password_hash("TerraAdmin2026!"),
                full_name="Terra Lead Scientist",
                is_active=True,
                is_verified=True,
                is_superuser=True,
            )
            session.add(admin)
            await session.flush()

            session.add(UserProfile(user_id=admin.id, organization="Terra Global Institute", country="Global"))
            session.add(UserPreference(user_id=admin.id, language="en", theme="dark", units_system="metric"))

        # 2. Seed Data Sources
        sources = [
            ("NASA POWER Climatology", "NASA Langley Research Center", "https://power.larc.nasa.gov", "Open Access / Public Domain", "Global (0.5° x 0.5° resolution)"),
            ("Copernicus Sentinel-2 MSI", "European Space Agency (ESA)", "https://dataspace.copernicus.eu", "Copernicus Open Access", "Global (10m Multispectral)"),
            ("Open-Meteo Weather API", "Open-Meteo", "https://open-meteo.com", "Creative Commons Attribution 4.0", "Global High-Resolution ECMWF / GFS"),
            ("OpenStreetMap Nominatim", "OpenStreetMap Foundation", "https://nominatim.openstreetmap.org", "ODbL 1.0", "Global Cadastral & Geocoding"),
            ("ISRIC SoilGrids 250m", "ISRIC — World Soil Information", "https://soilgrids.org", "CC-BY 4.0", "Global 250m Spatial Soil Map"),
        ]

        for name, provider, url, license_type, cov in sources:
            s_stmt = select(DataSource).where(DataSource.name == name)
            s_res = await session.execute(s_stmt)
            if not s_res.scalar_one_or_none():
                ds = DataSource(
                    name=name,
                    provider=provider,
                    url=url,
                    license=license_type,
                    coverage=cov,
                )
                session.add(ds)

        # 3. Seed Default Reference Location
        loc_stmt = select(Location).where(Location.name == "Cairo Nile Valley Demonstration Site")
        loc_res = await session.execute(loc_stmt)
        if not loc_res.scalar_one_or_none():
            demo_loc = Location(
                name="Cairo Nile Valley Demonstration Site",
                country="Egypt",
                region="Cairo Governorate",
                latitude=30.0444,
                longitude=31.2357,
                elevation=25.0,
                climate_zone="BWh (Arid Desert)",
            )
            session.add(demo_loc)

        await session.commit()
        print("Database seeding completed successfully.", flush=True)

if __name__ == "__main__":
    import traceback
    try:
        asyncio.run(seed())
    except Exception:
        traceback.print_exc()
