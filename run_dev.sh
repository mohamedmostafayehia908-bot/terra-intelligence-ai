#!/usr/bin/env bash
set -e

echo "=========================================================="
echo "       TERRA INTELLIGENCE AI - STARTUP ASSISTANT"
echo "=========================================================="

if [ ! -f ".env" ]; then
    echo "[INFO] Copying .env.example to .env..."
    cp .env.example .env
fi

if command -v docker &> /dev/null; then
    echo "[INFO] Starting with Docker Compose..."
    docker compose up -d --build
    echo "[SUCCESS] Terra Intelligence AI running!"
    echo "Frontend: http://localhost:3000"
    echo "Backend API: http://localhost:8000/docs"
else
    echo "[INFO] Docker not found. Starting manual processes..."
    echo "Please run backend and frontend in separate terminals:"
    echo "1. Backend: cd backend && source venv/bin/activate && uvicorn app.main:app --reload"
    echo "2. Frontend: cd frontend && npm run dev"
fi
