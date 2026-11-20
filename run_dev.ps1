# Terra Intelligence AI - Development Launch Script (Windows PowerShell)

Write-Host "==========================================================" -ForegroundColor Green
Write-Host "       TERRA INTELLIGENCE AI - STARTUP ASSISTANT" -ForegroundColor Green
Write-Host "==========================================================" -ForegroundColor Green

# 1. Check for .env file
if (-not (Test-Path ".env")) {
    Write-Host "[INFO] Copying .env.example to .env..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
}

# 2. Check if Docker is available
$dockerAvailable = Get-Command "docker" -ErrorAction SilentlyContinue

if ($dockerAvailable) {
    Write-Host "[INFO] Docker detected. You can launch full platform with:" -ForegroundColor Cyan
    Write-Host "       docker compose up -d --build" -ForegroundColor White
} else {
    Write-Host "[INFO] Docker not detected in PATH. Manual local execution instructions:" -ForegroundColor Yellow
    Write-Host "1. Backend:" -ForegroundColor White
    Write-Host "   cd backend; python -m venv venv; .\venv\Scripts\Activate.ps1; pip install -r requirements.txt; uvicorn app.main:app --reload" -ForegroundColor Gray
    Write-Host "2. Frontend:" -ForegroundColor White
    Write-Host "   cd frontend; npm install; npm run dev" -ForegroundColor Gray
}

Write-Host "==========================================================" -ForegroundColor Green
Write-Host "API Documentation will be available at: http://localhost:8000/docs" -ForegroundColor Cyan
Write-Host "Web Application will be available at:  http://localhost:3000" -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Green
