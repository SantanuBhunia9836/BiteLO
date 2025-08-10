@echo off
cd %~dp0

echo Checking Docker status...
docker info > nul 2>&1
if errorlevel 1 (
  echo Docker is not running. Please start Docker Desktop first.
  pause
  exit /b 1
)

echo Starting FOODix Docker containers...
docker-compose up -d

echo Waiting for services to start...
timeout /t 5 /nobreak > nul

echo Checking services status...
docker ps | findstr "foodix-backend" > nul
if errorlevel 1 (
  echo Backend service failed to start.
  echo Check logs with: docker-compose logs backend
  pause
  exit /b 1
)

docker ps | findstr "foodix-frontend" > nul
if errorlevel 1 (
  echo Frontend service failed to start.
  echo Check logs with: docker-compose logs frontend
  pause
  exit /b 1
)

docker ps | findstr "foodix-mongodb" > nul
if errorlevel 1 (
  echo MongoDB service failed to start.
  echo Check logs with: docker-compose logs mongodb
  pause
  exit /b 1
)

echo.
echo All services are running successfully!
echo.
echo FOODix is available at: http://localhost
echo Admin interface: http://localhost/admin/login
echo Backend API: http://localhost:5000/api
echo.
echo To stop the services, run: docker-compose down
echo.

pause 