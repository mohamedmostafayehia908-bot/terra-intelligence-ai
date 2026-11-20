import pytest
from httpx import AsyncClient, ASGITransport
from app.main import app

@pytest.mark.asyncio
async def test_health_check_endpoint():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "operational"
        assert "Terra Intelligence AI" in data["service"]

@pytest.mark.asyncio
async def test_crops_list_endpoint():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/api/v1/crops")
        assert response.status_code == 200
        data = response.json()
        assert data["total"] >= 15
        assert any(c["name"] == "Wheat" for c in data["crops"])

@pytest.mark.asyncio
async def test_reverse_geocode_endpoint():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.post(
            "/api/v1/locations/reverse-geocode",
            json={"latitude": 30.0444, "longitude": 31.2357},
        )
        assert response.status_code == 200
        data = response.json()
        assert "display_name" in data

@pytest.mark.asyncio
async def test_ai_chat_offline_fallback():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.post(
            "/api/v1/ai/chat",
            json={"message": "What is the solar energy potential of this site?"},
        )
        assert response.status_code == 200
        data = response.json()
        assert "response" in data
        assert "provider_used" in data
