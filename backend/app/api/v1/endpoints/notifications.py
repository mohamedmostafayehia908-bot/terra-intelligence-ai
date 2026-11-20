from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.models.notification import Notification

router = APIRouter()

@router.get("")
async def list_notifications(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    stmt = (
        select(Notification)
        .where(Notification.user_id == current_user.id)
        .order_by(Notification.created_at.desc())
        .limit(20)
    )
    res = await db.execute(stmt)
    notifications = list(res.scalars().all())

    # If no notifications exist yet, return helpful welcome notifications
    if not notifications:
        return [
            {
                "id": "welcome_1",
                "title": "Welcome to Terra Intelligence AI",
                "message": "Start by selecting a location on the interactive map to generate environmental intelligence.",
                "type": "info",
                "is_read": False,
                "created_at": "Just now",
            },
            {
                "id": "welcome_2",
                "title": "Data Sources Connected",
                "message": "NASA POWER, Open-Meteo, and OpenStreetMap datasets are ready for analysis.",
                "type": "completion",
                "is_read": False,
                "created_at": "Just now",
            },
        ]

    return notifications

@router.put("/{notification_id}/read")
async def mark_notification_read(
    notification_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Notification).where(
        (Notification.id == notification_id) & (Notification.user_id == current_user.id)
    )
    res = await db.execute(stmt)
    n = res.scalar_one_or_none()
    if n:
        n.is_read = True
        await db.commit()
    return {"message": "Notification marked as read"}
