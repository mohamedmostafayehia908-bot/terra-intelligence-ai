import json
import os
from typing import List, Optional
from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel

router = APIRouter()

crops_file = os.path.join(
    os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(__file__)))),
    "data",
    "crops.json",
)

def load_crops():
    try:
        with open(crops_file, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return []

class CropCompareRequest(BaseModel):
    crop_names: List[str]

@router.get("")
async def list_crops(
    q: Optional[str] = Query(None, description="Search crop name or scientific name"),
    category: Optional[str] = Query(None, description="Filter by crop category"),
):
    crops = load_crops()
    if q:
        query = q.lower().strip()
        crops = [
            c for c in crops
            if query in c.get("name", "").lower()
            or query in c.get("scientific_name", "").lower()
            or query in c.get("arabic_name", "").lower()
            or query in c.get("category", "").lower()
            or any(query in str(v).lower() for v in c.get("names_i18n", {}).values())
        ]
    if category:
        crops = [c for c in crops if c["category"].lower() == category.lower()]
    return {"total": len(crops), "crops": crops}

@router.get("/categories")
async def list_categories():
    crops = load_crops()
    cats = sorted(list(set(c["category"] for c in crops)))
    return {"categories": cats}

@router.get("/{crop_name}")
async def get_crop(crop_name: str):
    crops = load_crops()
    name_clean = crop_name.lower()
    for c in crops:
        if c["name"].lower() == name_clean:
            return c
    raise HTTPException(status_code=404, detail="Crop not found")

@router.post("/compare")
async def compare_crops(payload: CropCompareRequest):
    if len(payload.crop_names) < 2:
        raise HTTPException(status_code=400, detail="Select at least 2 crops to compare")
    crops = load_crops()
    crop_dict = {c["name"].lower(): c for c in crops}
    
    compared = []
    for name in payload.crop_names:
        key = name.lower()
        if key in crop_dict:
            compared.append(crop_dict[key])

    return {"crops": compared}
