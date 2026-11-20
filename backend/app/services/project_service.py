from typing import List, Optional, Dict, Any
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete
from app.models.project import Project, ProjectLocation
from app.models.location import Location

class ProjectService:
    @staticmethod
    async def list_user_projects(db: AsyncSession, user_id: str) -> List[Project]:
        stmt = select(Project).where(Project.user_id == user_id).order_by(Project.created_at.desc())
        res = await db.execute(stmt)
        return list(res.scalars().all())

    @staticmethod
    async def get_project(db: AsyncSession, project_id: str, user_id: str) -> Optional[Project]:
        stmt = select(Project).where((Project.id == project_id) & (Project.user_id == user_id))
        res = await db.execute(stmt)
        return res.scalar_one_or_none()

    @staticmethod
    async def create_project(
        db: AsyncSession,
        user_id: str,
        name: str,
        description: Optional[str] = None,
        location_id: Optional[str] = None,
    ) -> Project:
        project = Project(
            user_id=user_id,
            name=name.strip(),
            description=description,
            status="active",
        )
        db.add(project)
        await db.flush()

        if location_id:
            p_loc = ProjectLocation(
                project_id=project.id,
                location_id=location_id,
                is_primary=True,
            )
            db.add(p_loc)

        await db.commit()
        await db.refresh(project)
        return project

    @staticmethod
    async def update_project(
        db: AsyncSession,
        project_id: str,
        user_id: str,
        name: Optional[str] = None,
        description: Optional[str] = None,
        status: Optional[str] = None,
    ) -> Optional[Project]:
        project = await ProjectService.get_project(db, project_id, user_id)
        if not project:
            return None

        if name:
            project.name = name.strip()
        if description is not None:
            project.description = description
        if status:
            project.status = status

        await db.commit()
        await db.refresh(project)
        return project

    @staticmethod
    async def delete_project(db: AsyncSession, project_id: str, user_id: str) -> bool:
        project = await ProjectService.get_project(db, project_id, user_id)
        if not project:
            return False
        await db.delete(project)
        await db.commit()
        return True

    @staticmethod
    async def duplicate_project(db: AsyncSession, project_id: str, user_id: str) -> Optional[Project]:
        orig = await ProjectService.get_project(db, project_id, user_id)
        if not orig:
            return None

        clone = Project(
            user_id=user_id,
            name=f"{orig.name} (Copy)",
            description=orig.description,
            status="active",
        )
        db.add(clone)
        await db.commit()
        await db.refresh(clone)
        return clone
