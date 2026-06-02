# Startup Guide

GTFS-Web is a full-stack transit data management platform. This guide covers how to start each service for local development.

---

## Prerequisites

| Tool | Version | Purpose |
|------|---------|---------|
| Go | 1.24+ | Backend runtime |
| Node.js | 20+ | Frontend tooling |
| PostgreSQL | 15+ | Primary database |
| Docker + Compose | Latest | Containerised stack (optional) |

---

## Option A — Docker (Recommended)

Starts the database and backend in containers; front-ends are still run locally for hot reload.

```bash
# 1. Copy and fill in environment variables
cp .env.example .env

# 2. Start database + backend
docker compose up -d

# 3. Verify backend is healthy
curl http://localhost:8080/api/agencies
```

The backend auto-migrates all tables on first start.

---

## Option B — Manual (All Local)

### 1. PostgreSQL

Create a database and user, then note the credentials for the next step.

```sql
CREATE USER gtfs_user WITH PASSWORD 'gtfs_password';
CREATE DATABASE gtfs_db OWNER gtfs_user;
```

### 2. Backend (Go + Gin)

```bash
cd backend

# Set environment variables (or create a .env in this directory)
export DB_HOST=localhost
export DB_USER=gtfs_user
export DB_PASSWORD=gtfs_password
export DB_NAME=gtfs_db
export DB_PORT=5432

# Download dependencies
go mod download

# Run the server
go run main.go
```

The API will be available at `http://localhost:8080`.  
Tables are created automatically via GORM `AutoMigrate` on startup.

**Seed sample data (optional)**

```bash
# From project root
npm run seed
```

---

### 3. Frontend (CMS + Web Viewer)

Install dependencies for both frontends, then start them from the project root:

```bash
# Install (first time only)
npm --prefix frontend/cms install
npm --prefix frontend/web install

# Start both frontends in parallel (from project root)
npm run dev
```

Or start them individually:

```bash
npm run dev:cms   # CMS only  → http://localhost:5173
npm run dev:web   # Web Viewer only → http://localhost:3000
```

**Environment variable** (optional — both default to localhost):

```
VITE_API_BASE_URL=http://localhost:8080/api
```

---

## Port Summary

| Service | Port | URL |
|---------|------|-----|
| Backend API | 8080 | http://localhost:8080/api |
| CMS Dashboard | 5173 | http://localhost:5173 |
| Web Viewer | 3000 | http://localhost:3000 |
| PostgreSQL | 5432 (local) / 5433 (Docker) | — |

---

## Environment Variables Reference

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `DB_HOST` | Yes | — | PostgreSQL hostname |
| `DB_USER` | Yes | — | Database username |
| `DB_PASSWORD` | Yes | — | Database password |
| `DB_NAME` | Yes | — | Database name |
| `DB_PORT` | No | `5432` | Database port |
| `VITE_API_BASE_URL` | No | `http://localhost:8080/api` | CMS/Web API base |
| `VITE_DEMO_MODE` | No | `false` | Enable mock API (no backend needed) |

---

## Useful Scripts (project root)

```bash
npm run dev               # Start CMS + Web Viewer in parallel
npm run dev:cms           # Start CMS only (port 5173)
npm run dev:web           # Start Web Viewer only (port 3000)
npm run dev:backend       # Start Go backend (port 8080)
npm run seed              # Load sample GTFS data from SQL file
npm run validate:gtfs     # Validate exported GTFS bundle
npm run build:cms:porto   # Production build for CMS
npm run build:web:porto   # Production build for Web Viewer
npm run screenshots       # Automated UI screenshots
```

---

## Verify Everything is Working

1. Backend: `curl http://localhost:8080/api/agencies` → returns `[]` or agency list
2. GTFS Export: `curl -o gtfs.zip http://localhost:8080/api/export/gtfs` → downloads ZIP
3. Realtime Feed: `curl http://localhost:8080/api/realtime/vehicles` → binary protobuf response
4. CMS: open `http://localhost:5173` → Dashboard loads with stats
5. Web Viewer: open `http://localhost:3000` → Fullscreen map renders

---

## Common Issues

| Symptom | Likely Cause | Fix |
|---------|-------------|-----|
| `connection refused :8080` | Backend not running | `go run main.go` in `backend/` |
| `CORS error` in browser | Wrong API URL | Check `VITE_API_BASE_URL` in `.env` |
| `relation does not exist` | DB not migrated | Backend auto-migrates — restart it |
| Map tiles not loading | No internet / wrong provider | Check Settings page in CMS |
| Realtime feed empty | No trips or stops seeded | Run `npm run seed` |
