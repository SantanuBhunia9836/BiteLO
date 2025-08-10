#!/bin/bash

# Navigate to the docker_foodix directory
cd "$(dirname "$0")"

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
  echo "Docker is not running. No containers to stop."
  exit 1
fi

# Stop all services
echo "Stopping FOODix Docker containers..."
docker-compose down

echo "All FOODix containers have been stopped." 