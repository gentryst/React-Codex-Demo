# Build and run Weather Dashboard containers locally
# Usage: .\build-and-run.ps1

Write-Host "Building Weather Dashboard containers..." -ForegroundColor Cyan
Write-Host ""

$ErrorActionPreference = "Stop"

try {
    Write-Host "Building API container..." -ForegroundColor Yellow
    docker build -f Dockerfile.api -t weather-api:dev .
    
    Write-Host ""
    Write-Host "Building Frontend container..." -ForegroundColor Yellow
    docker build -f Dockerfile.frontend -t weather-frontend:dev .
    
    Write-Host ""
    Write-Host "Containers built successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Starting containers with docker-compose..." -ForegroundColor Yellow
    docker-compose up -d
    
    Write-Host ""
    Write-Host "Containers are starting..." -ForegroundColor Green
    Write-Host ""
    Write-Host "Frontend:      http://localhost:3000" -ForegroundColor Cyan
    Write-Host "API:           http://localhost:5000/api/weather" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Useful commands:" -ForegroundColor Yellow
    Write-Host "  View logs:   docker-compose logs -f" -ForegroundColor Gray
    Write-Host "  Stop:        docker-compose down" -ForegroundColor Gray
    Write-Host "  Restart:     docker-compose restart" -ForegroundColor Gray
}
catch {
    Write-Host "Error: $_" -ForegroundColor Red
    exit 1
}
