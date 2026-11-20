from fastapi import APIRouter
from app.api.v1.endpoints import (
    auth,
    users,
    projects,
    locations,
    environment,
    energy,
    agriculture,
    crops,
    plant_health,
    irrigation,
    water,
    satellite,
    climate,
    land,
    digital_twin,
    carbon,
    waste,
    market,
    ai_assistant,
    sustainability,
    reports,
    notifications,
)

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["Authentication"])
api_router.include_router(users.router, prefix="/users", tags=["User Profiles & Preferences"])
api_router.include_router(projects.router, prefix="/projects", tags=["Project Management"])
api_router.include_router(locations.router, prefix="/locations", tags=["Location Intelligence"])
api_router.include_router(environment.router, prefix="/environment", tags=["Environmental Engine"])
api_router.include_router(energy.router, prefix="/energy", tags=["Renewable Energy Intelligence"])
api_router.include_router(agriculture.router, prefix="/agriculture", tags=["Agricultural Intelligence"])
api_router.include_router(crops.router, prefix="/crops", tags=["Global Crop Explorer"])
api_router.include_router(plant_health.router, prefix="/plant-health", tags=["Plant Health Intelligence"])
api_router.include_router(irrigation.router, prefix="/irrigation", tags=["Smart Irrigation Engine"])
api_router.include_router(water.router, prefix="/water", tags=["Water Resource Intelligence"])
api_router.include_router(satellite.router, prefix="/satellite", tags=["Satellite Remote Sensing"])
api_router.include_router(climate.router, prefix="/climate", tags=["Climate Risk Intelligence"])
api_router.include_router(land.router, prefix="/land", tags=["Land & Parcel Intelligence"])
api_router.include_router(digital_twin.router, prefix="/digital-twin", tags=["Environmental Digital Twin"])
api_router.include_router(carbon.router, prefix="/carbon", tags=["Carbon Footprint Intelligence"])
api_router.include_router(waste.router, prefix="/waste", tags=["Waste to Resource"])
api_router.include_router(market.router, prefix="/market", tags=["Market Intelligence"])
api_router.include_router(ai_assistant.router, prefix="/ai", tags=["Terra AI Assistant"])
api_router.include_router(sustainability.router, prefix="/sustainability", tags=["Smart Sustainability Planner"])
api_router.include_router(reports.router, prefix="/reports", tags=["Report Generation"])
api_router.include_router(notifications.router, prefix="/notifications", tags=["Notifications & Alerts"])
