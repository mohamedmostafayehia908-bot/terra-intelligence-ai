import asyncio
import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import engine, Base
from app.core.logging import setup_logging
from app.api.v1.router import api_router

setup_logging()
logger = logging.getLogger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Initializing Terra Intelligence AI Backend...")
    try:
        async with asyncio.timeout(3.0):
            async with engine.begin() as conn:
                await conn.run_sync(Base.metadata.create_all)
            logger.info("Database schemas verified and initialized successfully.")
    except Exception as e:
        logger.warning(f"Database schema auto-creation notice: {e}")
    yield
    logger.info("Shutting down Terra Intelligence AI Backend...")

app = FastAPI(
    title=settings.app_name,
    description="Global AI-powered Environmental Intelligence & Sustainability Platform API",
    version=settings.version,
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json",
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include v1 REST API
app.include_router(api_router, prefix="/api/v1")

@app.get("/health", tags=["Health & Status"])
async def health_check():
    return {
        "status": "operational",
        "service": settings.app_name,
        "version": settings.version,
        "environment": settings.environment,
    }
