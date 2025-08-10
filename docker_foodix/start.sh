#!/bin/bash

# Navigate to the docker_foodix directory
cd "$(dirname "$0")"

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
  echo "Docker is not running. Please start Docker first."
  exit 1
fi

# Start all services
echo "Starting FOODix Docker containers..."
docker-compose up -d

# Wait for services to be ready
echo "Waiting for services to start..."
sleep 5

# Check if services are running
echo "Checking services status..."
BACKEND_RUNNING=$(docker ps --filter "name=foodix-backend" --format "{{.Status}}" | grep -c "Up")
FRONTEND_RUNNING=$(docker ps --filter "name=foodix-frontend" --format "{{.Status}}" | grep -c "Up")
MONGODB_RUNNING=$(docker ps --filter "name=foodix-mongodb" --format "{{.Status}}" | grep -c "Up")

if [ $BACKEND_RUNNING -eq 1 ] && [ $FRONTEND_RUNNING -eq 1 ] && [ $MONGODB_RUNNING -eq 1 ]; then
  echo "All services are running successfully!"
  echo ""
  echo "FOODix is available at: http://localhost"
  echo "Admin interface: http://localhost/admin/login"
  echo "Backend API: http://localhost:5000/api"
  echo ""
  echo "To stop the services, run: docker-compose down"
else
  echo "Some services failed to start. Please check the logs with: docker-compose logs"
fi 