import os
import uuid
import aiofiles
from fastapi import APIRouter, UploadFile, File, HTTPException
from app.core.config import settings
from app.ai.plant_health_analyzer import PlantHealthAnalyzer

router = APIRouter()
analyzer = PlantHealthAnalyzer()

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
MAX_FILE_BYTES = settings.max_upload_size_mb * 1024 * 1024

@router.post("/analyze")
async def analyze_plant_image(file: UploadFile = File(...)):
    # Validate extension
    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file format '{ext}'. Supported formats: JPEG, PNG, WebP.",
        )

    # Read and validate size
    content = await file.read()
    if len(content) > MAX_FILE_BYTES:
        raise HTTPException(
            status_code=400,
            detail=f"File exceeds maximum allowed upload size of {settings.max_upload_size_mb} MB.",
        )

    unique_filename = f"{uuid.uuid4()}{ext}"
    saved_path = os.path.join(settings.upload_dir, unique_filename)

    async with aiofiles.open(saved_path, "wb") as out_file:
        await out_file.write(content)

    # Execute Computer Vision & Agronomic Diagnostic Pipeline
    result = analyzer.analyze_image(saved_path)
    result["file_name"] = file.filename
    result["stored_filename"] = unique_filename
    return result
