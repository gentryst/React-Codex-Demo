# Quick Start - Synology NAS Deployment

## 🚀 Deploy to Synology NAS in 3 Steps

### Step 1: Copy Project to NAS
Copy the entire `React-Codex-Demo` folder to your NAS shared drive:
- Example path: `/docker/React-Codex-Demo` or `/volume1/docker/React-Codex-Demo`

### Step 2: Open Container Manager
1. Login to Synology DSM dashboard
2. Open **Container Manager**
3. Go to **Project**
4. Click **Create**, select the folder containing `docker-compose.yml`
5. Name it `weather-dashboard`
6. Click **Done** and wait 5-10 minutes for build

### Step 3: Access Your App
- **Frontend**: `http://[NAS-IP]:3000`
- **API**: `http://[NAS-IP]:8080/api/weather`

---

## 🧪 Test Locally First (Windows)

### Option A: Use Batch Script
```
Double-click: build-and-run.bat
```

### Option B: Manual Commands
```powershell
# Build containers
docker build -f Dockerfile.api -t weather-api:dev .
docker build -f Dockerfile.frontend -t weather-frontend:dev .

# Start with compose
docker-compose up -d

# View status
docker ps
docker-compose logs -f
```

### Access Local App
- Frontend: `http://localhost:3000`
- API: `http://localhost:8080/api/weather`

### Stop Containers
```powershell
docker-compose down
```

---

## 📚 Full Documentation

See [DOCKER_DEPLOY.md](DOCKER_DEPLOY.md) for:
- Detailed troubleshooting
- Environment variable customization
- Docker Hub deployment option
- SSH deployment option
- Security best practices

---

## 🛠️ Files Included

| File | Purpose |
|------|---------|
| `Dockerfile.api` | .NET API container definition |
| `Dockerfile.frontend` | React frontend container definition |
| `docker-compose.yml` | Multi-container orchestration |
| `.dockerignore` | Files to exclude from build context |
| `build-and-run.bat` | Local build & run script |
| `DOCKER_DEPLOY.md` | Complete deployment guide |

---

## 🆘 Common Issues

**Containers won't start on Synology?**
- Check disk space: Settings → Volume → Status
- Check Container Manager logs for errors
- Verify ports 3000 and 5000 aren't in use

**Can't access frontend from browser?**
- Make sure containers show "Running" in Container Manager
- Try accessing from NAS IP, not localhost
- Check firewall rules on NAS

**API returns errors?**
- Restart containers via Container Manager
- Check Container Manager logs → select "api" container
- Ensure both containers deployed successfully

---

**Need help?** See the full guide in [DOCKER_DEPLOY.md](DOCKER_DEPLOY.md)
