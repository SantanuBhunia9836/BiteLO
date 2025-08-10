@echo off
cd %~dp0

echo Checking Docker status...
docker info > nul 2>&1
if errorlevel 1 (
  echo Docker is not running. No containers to stop.
  pause
  exit /b 1
)

echo Stopping FOODix Docker containers...
docker-compose down

echo.
echo All FOODix containers have been stopped.
echo.

pause 