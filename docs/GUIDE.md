# Startup Guide

**Last Updated**: 2026-12-23

GTFS-Web is a full-stack transit data management platform. This guide covers how to start each service for local development.

---

## Quick Commands — `gtfs` CLI

The repository includes `scripts/gtfs`, a small developer CLI that wraps the common startup, frontend, seeding and load-testing commands. Use it from anywhere inside or outside the project directory:

```bash
gtfs start        # Start PostgreSQL + backend via Docker Compose (port 8080)
gtfs status       # Check backend, containers and listening ports
gtfs stop         # Stop the GTFS-Web Docker containers (keeps data)
gtfs web          # Start Web Viewer only (http://localhost:3001)
gtfs cms          # Start CMS Dashboard only (http://localhost:5173)
gtfs dev          # Start CMS + Web Viewer together
gtfs seed         # Load backend/seed_purbalingga.sql into Docker PostgreSQL
gtfs loadtest     # Run k6 load test (50 VU, 3 minutes)
gtfs stress       # Run k6 stress test (25→200 VU, 7 phases)
gtfs info         # Serve & open the CLI guide web page (default :4040)
gtfs guide        # Show command reference
```

`gtfs info` starts a small local web server (`scripts/gtfs_info_server.py`) and opens `docs/gtfs-cli.html` in the browser. Use `gtfs info --port 4041 --no-open` to change the port or skip opening the browser. The page explains what each command does, including what load test vs stress test means (VU, p95, error rate, thresholds), shows the raw terminal command underneath each `gtfs` wrapper, and provides **Copy** buttons plus **Run** buttons that execute allowlisted commands locally and display their output. Run buttons only work when the page is served via `gtfs info`; the server binds to `127.0.0.1` and accepts only the predefined command list in `scripts/gtfs_info_server.py`.

### Enable the `gtfs` alias

The command is enabled as a shell alias in `~/.zshrc`:

```bash
alias gtfs="$HOME/Projects/GTFS-Web/scripts/gtfs"
```

After adding it, reload the shell once:

```bash
source ~/.zshrc
```

Then run `gtfs start` from any directory.

### Typical flow

```bash
# 1. Start database + backend
gtfs start

# 2. Optional: seed sample data
gtfs seed

# 3. Start the public Web Viewer in another terminal
gtfs web

# 4. Run API load test (backend must be running)
gtfs loadtest
```

Notes:
- `gtfs start` uses Docker Compose (`postgres` + `backend`). Use `gtfs start --build` to rebuild the backend image, or `gtfs start --local` to run `go run main.go` in `backend/` instead.
- `gtfs loadtest` and `gtfs stress` require `k6` and a running backend. Their scripts live in `testing/scripts/load_test.js` and `testing/scripts/stress_test.js`. Set `BASE_URL=https://api.destucikal.site` to run them against the VPS production API (default is `http://localhost:8080`).
- The CLI reads database credentials from `.env` for `gtfs seed`; Docker Compose reads `.env` automatically for `gtfs start`.
- Full command list is available via `gtfs guide` (or `gtfs help`). `gtfs guide` and the `gtfs info` page now also explain each exported GTFS file (`agency.txt`, `stops.txt`, `routes.txt`, `trips.txt`, `stop_times.txt`, `shapes.txt`, `calendar.txt`) and the key GTFS validation rules.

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
npm run dev:web   # Web Viewer only → http://localhost:3001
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
| Web Viewer | 3001 | http://localhost:3001 |
| PostgreSQL | 5432 (local) / 5433 (Docker) | — |

---

## Production Deployment — VPS with Flat Subdomains

Recommended public URLs:

| URL | Service |
|-----|---------|
| `https://gtfs.destucikal.site` | Web Viewer (public) |
| `https://cms.destucikal.site` | CMS Dashboard |
| `https://api.destucikal.site` | Backend Go API |

### 1. DNS

Create these records in the `destucikal.site` DNS zone (A and optional AAAA):

| Type | Name | Value |
|------|------|-------|
| A | `gtfs` | VPS IPv4 |
| A | `cms` | VPS IPv4 |
| A | `api` | VPS IPv4 |

If you use Cloudflare DNS, start with **DNS only** (grey cloud) until Caddy has issued certificates; then optionally enable proxying with SSL mode **Full (strict)**.

### 2. Backend + PostgreSQL

```bash
cp .env.example .env
# Fill in production DB credentials, then:
docker compose up -d --build
```

`docker-compose.yml` binds API and PostgreSQL to `127.0.0.1` only (`127.0.0.1:8080` and `127.0.0.1:5433`), so they are not reachable from the internet; Caddy proxies `api.destucikal.site` to `127.0.0.1:8080`.

### 3. Build frontends for the live API

Do **not** use `build:cms:porto` / `build:web:porto` for the VPS: those scripts build the demo/mock versions with `/gtfs-cms/` and `/gtfs-web/` base paths for Cloudflare Pages. Build normally with the public API URL:

```bash
cd frontend/cms
VITE_API_BASE_URL=https://api.destucikal.site/api npm run build
sudo mkdir -p /var/www/gtfs-cms
sudo cp -r dist/. /var/www/gtfs-cms/

cd ../web
VITE_API_BASE_URL=https://api.destucikal.site/api npm run build
sudo mkdir -p /var/www/gtfs-web
sudo cp -r dist/. /var/www/gtfs-web/
```

### 4. Caddy (reverse proxy + automatic HTTPS)

The repository includes a root `Caddyfile` matching the three flat subdomains. Copy it to the VPS and reload Caddy:

```bash
sudo cp Caddyfile /etc/caddy/Caddyfile
sudo systemctl reload caddy
```

Only ports `80` and `443` should be open in the VPS firewall. The CMS has no built-in login yet; uncomment the `basic_auth` block in `Caddyfile` and generate a hash with `caddy hash-password` before exposing `cms.destucikal.site` publicly.

### 5. Verify

```bash
curl https://api.destucikal.site/api/agencies
curl -I https://gtfs.destucikal.site
curl -I https://cms.destucikal.site
```

---

## CI/CD — GitHub Actions

The repository includes `.github/workflows/ci-cd.yml`:

- **Build job** runs on every push and pull request: `go build ./...` for the backend, `npm ci` + `npm run build` for CMS and Web Viewer with `VITE_API_BASE_URL=https://api.destucikal.site/api`.
- **Deploy job** runs on pushes to `main` (and manual `workflow_dispatch` from `main`): SSH into the VPS, `git pull --ff-only origin main` in `VPS_APP_DIR`, `docker compose up -d --build`, then upload the built frontend files to `/var/www/gtfs-cms` and `/var/www/gtfs-web`.

Required GitHub Actions secrets:

| Secret | Value |
|--------|-------|
| `VPS_HOST` | VPS IPv4 address |
| `VPS_USER` | SSH user (e.g. `root`) |
| `VPS_SSH_KEY` | private deploy key (full contents, including BEGIN/END lines) |
| `VPS_APP_DIR` | `/opt/gtfs-web` |

The VPS needs the repository cloned at `VPS_APP_DIR`, a configured `.env`, Docker Compose, and Caddy configured once from the root `Caddyfile`. Deploy only runs from `main`; merge/push the `main` branch (or run the workflow manually on `main`) to deploy.

---

## Maintenance Mode — Firebase Remote Config

Both CMS Dashboard and Web Viewer use **Firebase Remote Config** parameter `is_maintenance` (Boolean, default `false`).

- Firebase config is initialized in `frontend/cms/src/firebase.ts` and `frontend/web/src/firebase.ts`.
- Frontends fetch and activate Remote Config on load, then refresh every 30 seconds.
- When `is_maintenance` is `true` (or `"true"`/`"1"`), both apps render **only** the maintenance page and do not mount the CMS workspace or the Web Viewer map.
- When set back to `false`, the next refresh restores the normal UI automatically (reload page if needed).

### Set the parameter in Firebase Console

1. Open Firebase project **gtfs-8cd46** → **Remote Config**.
2. Create parameter `is_maintenance` with type **Boolean**, default value `false`, then **Publish changes**.
3. To enable maintenance, set its value to `true` and click **Publish changes**.
4. Wait up to 30 seconds or reload `https://cms.destucikal.site` and `https://gtfs.destucikal.site`.
5. To disable maintenance, set `is_maintenance` back to `false` and **Publish changes**.

Note: the Firebase web config is a public client configuration (not a server secret); no Firebase service account is needed for Remote Config in the browser.

---

## Environment Variables Reference

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `DB_HOST` | Yes | — | PostgreSQL hostname |
| `DB_USER` | Yes | — | Database username |
| `DB_PASSWORD` | Yes | — | Database password |
| `DB_NAME` | Yes | — | Database name |
| `DB_PORT` | No | `5432` | Database port |
| `CORS_ALLOWED_ORIGINS` | No | localhost + `https://gtfs.destucikal.site`, `https://cms.destucikal.site` | Comma-separated allowed frontend origins |
| `VITE_API_BASE_URL` | No | `http://localhost:8080/api` | CMS/Web API base |
| `VITE_DEMO_MODE` | No | `false` | Enable mock API (no backend needed) |

---

## Useful Scripts (project root)

```bash
npm run dev               # Start CMS + Web Viewer in parallel
npm run dev:cms           # Start CMS only (port 5173)
npm run dev:web           # Start Web Viewer only (port 3001)
npm run dev:backend       # Start Go backend (port 8080)
npm run seed              # Load sample GTFS data from SQL file
npm run validate:gtfs     # Validate exported GTFS bundle
npm run build:cms:porto   # Production build for CMS
npm run build:web:porto   # Production build for Web Viewer
npm run screenshots       # Automated UI screenshots
```

---

## API Collection (Bruno)

All 34 backend endpoints are in `bruno/`, a [Bruno](https://www.usebruno.com) collection that is part of the repository.

1. In Bruno choose **Open Collection** and select the `bruno/` folder.
2. Select the **Local** environment (top right). The backend must be running on `baseUrl`.
3. Open a request to see its method, path parameters, example body and a short description, including which frontend calls it. Run a folder, or the whole collection with the Runner.

| Folder | Endpoints | Called by |
|--------|-----------|-----------|
| Settings | list, update | Web Viewer (list), CMS |
| Agencies | list, create, update, delete | CMS |
| Stops | list, create, update, delete, routes of a stop, stop times, all stop-route links, set routes of a stop | Web Viewer (list, stop times), CMS |
| Routes | list, create, update, delete | Web Viewer (list), CMS |
| Trips | list, create, update, delete, get / replace / add trip stops | Web Viewer (list), CMS |
| Shapes | list ids, get, bulk, create, replace, delete | Web Viewer (get), CMS |
| Feeds | GTFS export (zip), vehicle positions (protobuf) | Web Viewer (vehicle positions) |
| Activity Logs | list | CMS |

| Variable | Default | Meaning |
|----------|---------|---------|
| `baseUrl` | `http://localhost:8080` | API host |
| `agencyId`, `routeId`, `stopId`, `stopId2`, `tripId` | `1`, `1`, `1`, `2`, `1` | Existing rows used by read requests and as foreign keys |
| `shapeId` | `SHP_1` | Shape to read. A freshly seeded database uses `SHP_001` |
| `testShapeId` | `SHP_BRUNO` | Shape created and deleted by the Shapes folder |
| `settingKey`, `settingValue` | `autosave_delay`, `2000` | Setting written by `Update setting` |

Each create request stores the new id (`createdAgencyId`, `createdStopId`, `createdRouteId`, `createdTripId`), and every update and delete request uses only those ids, so running a folder from top to bottom leaves existing data as it was. `GET /api/stops/:id/routes` returns `null`, not `[]`, when a stop has no routes.

Without the app, from the project root:

```bash
cd bruno && npx @usebruno/cli run -r --env Local
```

---

## Black Box Test (API)

`testing/scripts/blackbox_test.sh` runs the API-checkable acceptance tests from Tabel 4.21 (AT-01 to AT-04, AT-06 to AT-10) against a running backend. It creates its own data, checks the result of each step, then deletes it. The result is written to `testing/results/blackbox_summary.txt`.

```bash
BASE_URL=http://localhost:8080 testing/scripts/blackbox_test.sh
```

Run it against a throwaway backend if you want zero trace in the activity log. AT-05 (OSRM road-snapping), AT-07 (cascade schedule calculation), AT-11 (vehicle animation) and AT-12 (search) are checked in the browser because the logic lives in the frontend. Their screenshots are in `testing/results/evidence/`, captured with Playwright against a throwaway backend.

### Realistic seed data

`node scripts/gen_realistic_seed.js` regenerates `backend/seed_purbalingga.sql` (needs internet). Stops are real places (coordinates from OpenStreetMap Nominatim) snapped to the nearest road, and every shape is a road route from the public OSRM server. Result: 2 routes (K1, K2), 5 stops, 4 trips (both directions) with timed trip stops. Load it with `npm run seed`; it truncates the existing data first.

## Verify Everything is Working

1. Backend: `curl http://localhost:8080/api/agencies` → returns `[]` or agency list
2. GTFS Export: `curl -o gtfs.zip http://localhost:8080/api/export/gtfs` → downloads ZIP
3. Realtime Feed: `curl http://localhost:8080/api/realtime/vehicles` → binary protobuf response
4. CMS: open `http://localhost:5173` → Dashboard loads with stats
5. Web Viewer: open `http://localhost:3001` → Fullscreen map renders

---

## Common Issues

| Symptom | Likely Cause | Fix |
|---------|-------------|-----|
| `connection refused :8080` | Backend not running | `go run main.go` in `backend/` |
| `CORS error` in browser | Wrong API URL | Check `VITE_API_BASE_URL` in `.env` |
| `relation does not exist` | DB not migrated | Backend auto-migrates — restart it |
| Map tiles not loading, or a grey "API KEY REQUIRED" map | No internet, or the tile server refused the request | Both maps load OpenStreetMap tiles (`tile.openstreetmap.org`). The tile URL is set in `frontend/web/src/components/MapComponent.tsx` and `frontend/cms/src/components/UnifiedMap.tsx` |
| Realtime feed empty | No trips or stops seeded | Run `npm run seed` |
