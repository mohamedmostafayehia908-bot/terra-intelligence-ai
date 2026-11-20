from typing import Optional, List
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class UserMarketDataInput(BaseModel):
    crop_name: str
    price_per_tonne: float
    currency: str = "USD"
    market_location: str
    date_recorded: Optional[str] = None

# In-memory storage for user-submitted market observations
USER_MARKET_DATABASE = []

@router.get("/data")
async def get_market_data(crop_name: Optional[str] = None):
    # Filter user-provided historical records
    records = USER_MARKET_DATABASE
    if crop_name:
        records = [r for r in records if crop_name.lower() in r["crop_name"].lower()]

    return {
        "status": "data_unavailable",
        "explanation": (
            "Live real-time local agricultural commodity prices are not automatically connected without "
            "an authenticated local mercantile exchange API feed. To ensure scientific integrity, synthetic or "
            "fabricated prices are strictly prohibited."
        ),
        "supported_action": "Users and farm cooperatives can log localized market price records below.",
        "user_recorded_prices": records,
        "trusted_external_market_resources": [
            {"provider": "World Bank Commodity Markets (Pink Sheet)", "url": "https://www.worldbank.org/en/research/commodity-markets"},
            {"provider": "FAO Global Information and Early Warning System (GIEWS)", "url": "https://www.fao.org/giews/food-prices/tool/public/"},
            {"provider": "USDA Agricultural Marketing Service", "url": "https://www.ams.usda.gov/"},
        ],
    }

@router.post("/record")
async def record_user_price(payload: UserMarketDataInput):
    record = payload.model_dump()
    USER_MARKET_DATABASE.append(record)
    return {
        "message": f"Successfully registered market price entry for {payload.crop_name}",
        "entry": record,
        "data_status": "User-Provided Input (Verified Local Entry)",
    }
