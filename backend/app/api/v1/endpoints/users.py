from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User, UserProfile, UserPreference
from app.schemas.user import UserResponse, UserProfileUpdate, UserPreferenceUpdate
from app.services.user_service import UserService

router = APIRouter()

@router.get("/profile")
async def get_profile(current_user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    stmt = select(UserProfile).where(UserProfile.user_id == current_user.id)
    res = await db.execute(stmt)
    prof = res.scalar_one_or_none()
    return {
        "id": current_user.id,
        "email": current_user.email,
        "username": current_user.username,
        "full_name": current_user.full_name,
        "organization": prof.organization if prof else None,
        "country": prof.country if prof else None,
        "bio": prof.bio if prof else None,
    }

@router.put("/profile")
async def update_profile(
    payload: UserProfileUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    user = await UserService.update_profile(
        db=db,
        user_id=current_user.id,
        full_name=payload.full_name,
        organization=payload.organization,
        country=payload.country,
        bio=payload.bio,
    )
    return {"message": "Profile updated successfully"}

@router.get("/preferences")
async def get_preferences(current_user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    stmt = select(UserPreference).where(UserPreference.user_id == current_user.id)
    res = await db.execute(stmt)
    pref = res.scalar_one_or_none()
    return {
        "language": pref.language if pref else "en",
        "theme": pref.theme if pref else "dark",
        "units_system": pref.units_system if pref else "metric",
    }

@router.put("/preferences")
async def update_preferences(
    payload: UserPreferenceUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    pref = await UserService.update_preference(
        db=db,
        user_id=current_user.id,
        language=payload.language,
        theme=payload.theme,
        units_system=payload.units_system,
    )
    return {"message": "Preferences updated successfully", "preferences": {
        "language": pref.language,
        "theme": pref.theme,
        "units_system": pref.units_system,
    }}
