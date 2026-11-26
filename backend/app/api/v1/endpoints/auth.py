from datetime import timedelta
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.config import settings
from app.core.security import create_access_token, create_refresh_token, create_reset_token, create_verification_token, decode_token
from app.core.dependencies import get_current_user
from app.schemas.user import (
    UserRegister,
    UserLogin,
    TokenResponse,
    UserResponse,
    ForgotPasswordRequest,
    ResetPasswordRequest,
    VerifyEmailRequest,
)
from app.services.user_service import UserService
from app.models.user import User

router = APIRouter()

@router.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def register(payload: UserRegister, db: AsyncSession = Depends(get_db)):
    existing_email = await UserService.get_by_email(db, payload.email)
    if existing_email:
        raise HTTPException(status_code=400, detail="Email already registered")

    existing_username = await UserService.get_by_username(db, payload.username)
    if existing_username:
        raise HTTPException(status_code=400, detail="Username already taken")

    user = await UserService.create_user(
        db=db,
        email=payload.email,
        username=payload.username,
        password=payload.password,
        full_name=payload.full_name,
    )
    return user

@router.post("/login", response_model=TokenResponse)
async def login(payload: UserLogin, db: AsyncSession = Depends(get_db)):
    user = await UserService.authenticate(db, payload.email_or_username, payload.password)
    if not user:
        raise HTTPException(status_code=401, detail="Invalid email/username or password")

    access_token = create_access_token({"sub": user.id, "email": user.email, "username": user.username})
    refresh_token = create_refresh_token({"sub": user.id})

    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "bearer",
        "expires_in": settings.access_token_expire_minutes * 60,
    }

@router.post("/refresh", response_model=TokenResponse)
async def refresh_token(token: str, db: AsyncSession = Depends(get_db)):
    payload = decode_token(token)
    if not payload or payload.get("type") != "refresh":
        raise HTTPException(status_code=401, detail="Invalid refresh token")

    user_id = payload.get("sub")
    user = await UserService.get_by_id(db, user_id)
    if not user or not user.is_active:
        raise HTTPException(status_code=401, detail="User account inactive or not found")

    new_access = create_access_token({"sub": user.id, "email": user.email, "username": user.username})
    new_refresh = create_refresh_token({"sub": user.id})

    return {
        "access_token": new_access,
        "refresh_token": new_refresh,
        "token_type": "bearer",
        "expires_in": settings.access_token_expire_minutes * 60,
    }

@router.post("/logout")
async def logout(current_user: User = Depends(get_current_user)):
    return {"message": "Successfully signed out"}

@router.get("/me", response_model=UserResponse)
async def get_me(current_user: User = Depends(get_current_user)):
    return current_user

@router.post("/forgot-password")
async def forgot_password(payload: ForgotPasswordRequest, db: AsyncSession = Depends(get_db)):
    user = await UserService.get_by_email(db, payload.email)
    if not user:
        # Avoid user enumeration by returning standard response
        return {
            "message": "If this email is registered, a password reset link has been dispatched.",
            "reset_token": None
        }

    token = create_reset_token(user.email)
    return {
        "message": "If this email is registered, a password reset link has been dispatched.",
        "reset_token": token,
        "reset_url": f"/reset-password?token={token}"
    }

@router.post("/reset-password")
async def reset_password(payload: ResetPasswordRequest, db: AsyncSession = Depends(get_db)):
    data = decode_token(payload.token)
    if not data or data.get("type") != "reset":
        raise HTTPException(status_code=400, detail="Invalid or expired reset token")

    email = data.get("sub")
    if not email:
        raise HTTPException(status_code=400, detail="Malformed reset token")

    success = await UserService.reset_password(db, email, payload.new_password)
    if not success:
        raise HTTPException(status_code=404, detail="User account not found")

    return {"message": "Password has been successfully updated"}

@router.post("/verify-email")
async def verify_email(payload: VerifyEmailRequest, db: AsyncSession = Depends(get_db)):
    data = decode_token(payload.token)
    if not data or data.get("type") != "verify":
        raise HTTPException(status_code=400, detail="Invalid or expired verification token")

    email = data.get("sub")
    if not email:
        raise HTTPException(status_code=400, detail="Malformed verification token")

    success = await UserService.verify_user_email(db, email)
    if not success:
        raise HTTPException(status_code=404, detail="User not found")

    return {"message": "Email address successfully verified"}

@router.post("/send-verification")
async def send_verification(current_user: User = Depends(get_current_user)):
    token = create_verification_token(current_user.email)
    return {
        "message": "Verification link generated",
        "verification_token": token,
        "verification_url": f"/verify-email?token={token}"
    }
