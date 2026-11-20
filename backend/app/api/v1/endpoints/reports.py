import os
from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from pydantic import BaseModel
from typing import Optional, Dict, Any
from app.services.report_service import ReportService
from app.core.config import settings

router = APIRouter()

class ReportGenerateRequest(BaseModel):
    project_name: str
    location_data: Dict[str, Any]
    plan_data: Optional[Dict[str, Any]] = None
    language: str = "en"

@router.post("/generate")
async def generate_report(payload: ReportGenerateRequest):
    pdf_path = ReportService.generate_pdf(
        project_name=payload.project_name,
        location_data=payload.location_data,
        plan_data=payload.plan_data,
        language=payload.language,
    )
    filename = os.path.basename(pdf_path)
    return {
        "message": "Report generated successfully",
        "filename": filename,
        "download_url": f"/api/v1/reports/{filename}/download",
    }

@router.get("/{filename}/download")
async def download_report(filename: str):
    safe_filename = os.path.basename(filename)
    filepath = os.path.join(settings.reports_dir, safe_filename)
    if not os.path.exists(filepath):
        raise HTTPException(status_code=404, detail="Report file not found")
    return FileResponse(
        path=filepath,
        filename=safe_filename,
        media_type="application/pdf",
    )

@router.get("")
async def list_reports():
    reports = []
    if os.path.exists(settings.reports_dir):
        for f in os.listdir(settings.reports_dir):
            if f.endswith(".pdf"):
                path = os.path.join(settings.reports_dir, f)
                reports.append({
                    "filename": f,
                    "size_bytes": os.path.getsize(path),
                    "created_at": os.path.getctime(path),
                    "download_url": f"/api/v1/reports/{f}/download",
                })
    return {"reports": reports}
