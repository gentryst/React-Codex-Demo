@echo off
REM Build and run containers locally for testing

echo Building Weather Dashboard containers...
echo.

echo Building API container...
docker build -f Dockerfile.api -t weather-api:dev .
if errorlevel 1 (
    echo Error building API container
    exit /b 1
)

echo.
echo Building Frontend container...
docker build -f Dockerfile.frontend -t weather-frontend:dev .
if errorlevel 1 (
    echo Error building Frontend container
    exit /b 1
)

echo.
echo Containers built successfully!
echo.
echo Starting containers with docker-compose...
docker-compose up -d

echo.
echo Containers are starting...
echo.
echo Frontend: http://localhost:3000
echo API: http://localhost:5000/api/weather
echo.
echo To view logs: docker-compose logs -f
echo To stop: docker-compose down
