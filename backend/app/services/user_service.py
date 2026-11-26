from typing import Optional, Dict, Any
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.user import User, UserProfile, UserPreference
from app.core.security import get_password_hash, verify_password

class UserService:
    @staticmethod
    async def get_by_id(db: AsyncSession, user_id: str) -> Optional[User]:
        stmt = select(User).where(User.id == user_id)
        res = await db.execute(stmt)
        return res.scalar_one_or_none()

    @staticmethod
    async def get_by_email(db: AsyncSession, email: str) -> Optional[User]:
        stmt = select(User).where(User.email == email.lower().strip())
        res = await db.execute(stmt)
        return res.scalar_one_or_none()

    @staticmethod
    async def get_by_username(db: AsyncSession, username: str) -> Optional[User]:
        stmt = select(User).where(User.username == username.strip())
        res = await db.execute(stmt)
        return res.scalar_one_or_none()

    @staticmethod
    async def create_user(
        db: AsyncSession,
        email: str,
        username: str,
        password: str,
        full_name: Optional[str] = None,
    ) -> User:
        user = User(
            email=email.lower().strip(),
            username=username.strip(),
            hashed_password=get_password_hash(password),
            full_name=full_name,
            is_active=True,
            is_verified=True,
        )
        db.add(user)
        await db.flush()

        profile = UserProfile(user_id=user.id)
        preference = UserPreference(user_id=user.id)
        db.add(profile)
        db.add(preference)

        await db.commit()
        await db.refresh(user)
        return user

    @staticmethod
    async def authenticate(
        db: AsyncSession,
        email_or_username: str,
        password: str,
    ) -> Optional[User]:
        term = email_or_username.lower().strip()
        stmt = select(User).where((User.email == term) | (User.username == term))
        res = await db.execute(stmt)
        user = res.scalar_one_or_none()
        if user and verify_password(password, user.hashed_password):
            return user
        return None

    @staticmethod
    async def update_profile(
        db: AsyncSession,
        user_id: str,
        full_name: Optional[str] = None,
        organization: Optional[str] = None,
        country: Optional[str] = None,
        bio: Optional[str] = None,
    ) -> User:
        user = await UserService.get_by_id(db, user_id)
        if not user:
            raise ValueError("User not found")

        if full_name is not None:
            user.full_name = full_name

        stmt_prof = select(UserProfile).where(UserProfile.user_id == user_id)
        prof_res = await db.execute(stmt_prof)
        prof = prof_res.scalar_one_or_none()
        if not prof:
            prof = UserProfile(user_id=user_id)
            db.add(prof)

        if organization is not None:
            prof.organization = organization
        if country is not None:
            prof.country = country
        if bio is not None:
            prof.bio = bio

        await db.commit()
        await db.refresh(user)
        return user

    @staticmethod
    async def update_preference(
        db: AsyncSession,
        user_id: str,
        language: Optional[str] = None,
        theme: Optional[str] = None,
        units_system: Optional[str] = None,
    ) -> UserPreference:
        stmt = select(UserPreference).where(UserPreference.user_id == user_id)
        res = await db.execute(stmt)
        pref = res.scalar_one_or_none()
        if not pref:
            pref = UserPreference(user_id=user_id)
            db.add(pref)

        if language:
            pref.language = language
        if theme:
            pref.theme = theme
        if units_system:
            pref.units_system = units_system

        await db.commit()
        await db.refresh(pref)
        return pref

    @staticmethod
    async def reset_password(db: AsyncSession, email: str, new_password: str) -> bool:
        user = await UserService.get_by_email(db, email)
        if not user:
            return False
        user.hashed_password = get_password_hash(new_password)
        await db.commit()
        return True

    @staticmethod
    async def verify_user_email(db: AsyncSession, email: str) -> bool:
        user = await UserService.get_by_email(db, email)
        if not user:
            return False
        user.is_verified = True
        await db.commit()
        return True
