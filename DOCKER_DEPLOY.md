# Weather Dashboard - Docker Deployment Guide

This guide walks you through containerizing and deploying the Weather Dashboard application to your Synology NAS using Container Manager.

## Project Structure

```
React-Codex-Demo/
├── Dockerfile.frontend       # React app container
├── Dockerfile.api           # .NET API container
├── docker-compose.yml       # Docker Compose orchestration
├── api/                     # .NET 10 Weather API
├── react-codex-demo/        # React frontend application
└── DOCKER_DEPLOY.md         # This file
```

## Prerequisites

- Synology NAS with Container Manager installed
- Docker and Docker Compose support enabled on NAS
- SSH access to your NAS (optional, for advanced troubleshooting)
- At least 2GB free storage on NAS

## Option 1: Using Docker Compose (Recommended for Synology)

### Step 1: Prepare Files on Your NAS

1. Copy the entire `React-Codex-Demo` folder to your NAS via SMB/AFP shares
   - Connect to your NAS file share
   - Navigate to a location like `/docker` or `/volume1/docker`
   - Copy all contents

### Step 2: Deploy via Container Manager

1. **Open Container Manager** on your Synology NAS dashboard
2. **Go to Project**
3. **Create a new project:**
   - Click **Create**
   - Name: `weather-dashboard`
   - Path: Select the folder where you copied `React-Codex-Demo` (or the path containing `docker-compose.yml`)
   - Click **Next**

4. **Review and Deploy:**
   - Review the services (api and frontend)
   - Click **Done**
   - Wait for containers to build and start (5-10 minutes)

### Step 3: Access Your Applications

- **Frontend (React Dashboard)**: `http://your-nas-ip:3000`
- **API**: `http://your-nas-ip:8080/api/weather`

## Option 2: Build and Push to Docker Hub

### Step 1: Build Images Locally

```powershell
cd C:\code\React-Codex-Demo

# Build API
docker build -f Dockerfile.api -t yourusername/weather-api:latest .

# Build Frontend
docker build -f Dockerfile.frontend -t yourusername/weather-frontend:latest .
```

### Step 2: Push to Docker Hub

```powershell
# Login to Docker Hub
docker login

# Push images
docker push yourusername/weather-api:latest
docker push yourusername/weather-frontend:latest
```

### Step 3: Update docker-compose.yml

Replace the `build` sections with `image` references:

```yaml
services:
  api:
    image: yourusername/weather-api:latest
    # ... rest of config

  frontend:
    image: yourusername/weather-frontend:latest
    # ... rest of config
```

### Step 4: Deploy to Synology via Container Manager

- Follow the steps in Option 1 with the updated `docker-compose.yml`

## Option 3: Manual Deployment (Advanced)

### Via SSH (if SSH access is enabled):

```bash
# SSH into NAS
ssh admin@your-nas-ip

# Navigate to project directory
cd /volume1/docker/React-Codex-Demo

# Start containers
docker-compose up -d

# View logs
docker-compose logs -f

# Stop containers
docker-compose down
```

## Container Configuration

### API Container (weather-api)
- **Port**: 8080
- **Environment**: Production
- **Health Check**: Every 30 seconds
- **Restart Policy**: Unless stopped

### Frontend Container (weather-frontend)
- **Port**: 3000
- **Environment**: Production
- **Depends On**: API (healthy)
- **Restart Policy**: Unless stopped

## Network Configuration

Both containers communicate via a Docker bridge network (`weather-network`). The frontend uses the container name `weather-api` instead of `localhost` to communicate internally.

## Troubleshooting

### Containers Won't Start
1. Check disk space on NAS: `df -h`
2. Review logs in Container Manager dashboard
3. Verify ports 3000 and 8080 are available

### Can't Access Frontend/API
1. Check NAS firewall settings
2. Verify containers are running: Check Container Manager dashboard
3. Ensure ports are mapped correctly in docker-compose.yml
4. Check NAS network connectivity

### API Returns 502 Error
1. Verify API container is healthy in Container Manager
2. Check API logs for errors
3. Ensure both containers are on the same network

## Environment Variables

To customize deployment, you can modify these in `docker-compose.yml`:

- `ASPNETCORE_ENVIRONMENT`: Set to `Production` or `Development`
- `ASPNETCORE_URLS`: API listener URL (default: `http://+:8080`)
- `REACT_APP_API_URL`: Frontend API endpoint (for local docker: `http://weather-api:8080`)

## Data Persistence (Optional)

If you want to persist logs or data, add volume mounts to `docker-compose.yml`:

```yaml
api:
  volumes:
    - /volume1/docker/weather-logs:/app/logs

frontend:
  volumes:
    - /volume1/docker/weather-cache:/app/.cache
```

## Performance Tips

1. **Resource Allocation**: Set container CPU and memory limits in Container Manager
2. **Auto-restart**: Enabled by default (unless-stopped)
3. **Regular Updates**: Pull latest images periodically
4. **Monitoring**: Use Container Manager dashboard to monitor CPU/memory usage

## Maintenance

### Updating the Application

1. Copy updated files to NAS
2. In Container Manager, select the project
3. Click **Update** or rebuild with latest source

### Viewing Logs

1. Open Container Manager
2. Select your project
3. Check individual container logs

### Stopping Services

1. In Container Manager, select the project
2. Click **Stop**
3. Click **Start** to resume

## Security Notes

1. Change default ports if needed (3000, 8080) in `docker-compose.yml`
2. Consider placing behind a reverse proxy (nginx, traefik)
3. Use HTTPS in production (requires SSL certificate setup)
4. Restrict network access via NAS firewall rules

## Support & Resources

- Synology Container Manager: `https://www.synology.com/en-us/dsm/packages/ContainerManager`
- Docker Documentation: `https://docs.docker.com/`
- .NET on Docker: `https://hub.docker.com/_/microsoft-dotnet-aspnet/`
- Node.js on Docker: `https://hub.docker.com/_/node`

---

**Last Updated**: February 15, 2026
**Version**: 1.0
