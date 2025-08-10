# FOODix Docker Setup

This directory contains Docker configuration files for running the FOODix application in containers.

## Architecture

The application is divided into three main services:

1. **MongoDB** - Database for storing all application data
2. **Backend** - Node.js/Express API server
3. **Frontend** - React application served by Nginx

## Prerequisites

- Docker and Docker Compose installed on your system
- Git to clone the repository

## Getting Started

### Running the Application

1. Navigate to the docker_foodix directory:

```bash
cd docker_foodix
```

2. Start all services using Docker Compose:

```bash
docker-compose up
```

3. To run in detached mode (in the background):

```bash
docker-compose up -d
```

4. Access the application:
   - Frontend: http://localhost
   - Backend API: http://localhost:5000/api
   - Admin Interface: http://localhost/admin/login

### Stopping the Application

```bash
docker-compose down
```

### Rebuilding After Changes

```bash
docker-compose up --build
```

## Default Credentials

### MongoDB Admin

- Username: root
- Password: rootpassword

### Application Admin

- Email: admin@foodix.com
- Password: admin123

## Docker Volumes

- **mongodb_data**: Persists the MongoDB database files

## Environment Configuration

Environment variables are defined in the docker-compose.yml file. You can modify them as needed.

## Troubleshooting

### MongoDB Connection Issues

- Ensure the MongoDB container is running
- Check the connection string in the backend service

### Backend API Not Responding

- Check logs with: `docker logs foodix-backend`
- Ensure MongoDB is properly connected

### Frontend Not Loading

- Check Nginx logs with: `docker logs foodix-frontend`
- Ensure the backend API is accessible from the frontend container
