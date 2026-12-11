import os
from typing import List, Optional
from pydantic_settings import BaseSettings

_BACKEND_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
_ROOT_DIR = os.path.dirname(_BACKEND_DIR)


class Settings(BaseSettings):
    # Application
    app_name: str = "Terra Intelligence AI"
    version: str = "1.0.0"
    environment: str = "development"
    debug: bool = True
    log_level: str = "INFO"
    frontend_url: str = "http://localhost:3000"

    # Security & Auth
    secret_key: str = "terra-secret-key-development-minimum-32-chars-long!"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 120
    refresh_token_expire_days: int = 30

    # Database & Storage
    database_url: str = "sqlite+aiosqlite:///./terra_intelligence.db"
    redis_url: str = "redis://localhost:6379"
    max_upload_size_mb: int = 10
    upload_dir: str = "uploads"
    reports_dir: str = "reports_output"

    # External APIs
    nasa_power_api_url: str = "https://power.larc.nasa.gov/api"
    open_meteo_api_url: str = "https://api.open-meteo.com/v1"
    nominatim_api_url: str = "https://nominatim.openstreetmap.org"
    open_elevation_api_url: str = "https://api.open-elevation.com/api/v1"
    soilgrids_api_url: str = "https://rest.isric.org"

    # Copernicus Credentials (Optional)
    copernicus_user: Optional[str] = None
    copernicus_password: Optional[str] = None

    # LLM Providers (Optional — Terra AI Gateway is primary when configured)
    ai_provider: str = "auto"  # auto | gateway | gemini | openai | anthropic
    terra_ai_gateway_url: Optional[str] = "https://terra-ai-gateway.mohamedmostafayehia908.workers.dev/"
    terra_ai_gateway_token: Optional[str] = None
    terra_ai_gateway_model: str = "gemini-3.5-flash-lite"
    openai_api_key: Optional[str] = None
    openai_model: str = "gpt-4o-mini"
    gemini_api_key: Optional[str] = None
    gemini_model: str = "gemini-2.5-flash"
    anthropic_api_key: Optional[str] = None
    anthropic_model: str = "claude-3-5-sonnet-20241022"

    @property
    def allowed_origins(self) -> List[str]:
        return [
            self.frontend_url,
            "http://localhost:3000",
            "http://127.0.0.1:3000",
            "http://localhost:8000",
            "http://127.0.0.1:8000",
            "*",
        ]

    class Config:
        env_file = (
            os.path.join(_ROOT_DIR, ".env"),
            os.path.join(_BACKEND_DIR, ".env"),
        )
        extra = "ignore"


settings = Settings()

os.makedirs(settings.upload_dir, exist_ok=True)
os.makedirs(settings.reports_dir, exist_ok=True)
