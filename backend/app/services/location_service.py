from typing import Optional, Dict, Any
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.location import Location

class LocationService:
    @staticmethod
    async def get_by_id(db: AsyncSession, location_id: str) -> Optional[Location]:
        stmt = select(Location).where(Location.id == location_id)
        res = await db.execute(stmt)
        return res.scalar_one_or_none()

    @staticmethod
    async def find_or_create(
        db: AsyncSession,
        lat: float,
        lon: float,
        name: str,
        country: Optional[str] = None,
        region: Optional[str] = None,
        elevation: Optional[float] = None,
        climate_zone: Optional[str] = None,
    ) -> Location:
        # Check if identical coordinates already exist within 0.005 degrees (~500m)
        stmt = select(Location).where(
            (Location.latitude >= lat - 0.005) &
            (Location.latitude <= lat + 0.005) &
            (Location.longitude >= lon - 0.005) &
            (Location.longitude <= lon + 0.005)
        )
        res = await db.execute(stmt)
        existing = res.scalars().first()
        if existing:
            return existing

        new_loc = Location(
            name=name,
            country=country,
            region=region,
            latitude=lat,
            longitude=lon,
            elevation=elevation,
            climate_zone=climate_zone,
        )
        db.add(new_loc)
        await db.commit()
        await db.refresh(new_loc)
        return new_loc
