# Data Flow

**Project**: GTFS-Web  
**Last Updated**: 2026-11-03

This document describes how data moves through the system for each major operation.

---

## 1. System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                          CLIENTS                                 │
│                                                                  │
│   ┌──────────────────┐          ┌──────────────────────────┐   │
│   │   CMS Dashboard  │          │      Web Viewer           │   │
│   │ React 19 + Vite  │          │   React 18 + Mantine      │   │
│   │  localhost:5173  │          │     localhost:3001         │   │
│   └────────┬─────────┘          └───────────┬──────────────┘   │
│            │ REST JSON (Axios)               │ REST JSON +       │
│            │                                │ Protobuf (binary) │
└────────────┼────────────────────────────────┼───────────────────┘
             │                                │
             ▼                                ▼
┌────────────────────────────────────────────────────────────────┐
│                    BACKEND API (Go + Gin)                        │
│                        localhost:8080                            │
│                                                                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────┐   │
│  │ /agencies│  │ /routes  │  │  /trips  │  │  /realtime   │   │
│  │ /stops   │  │ /shapes  │  │ /export  │  │  /vehicles   │   │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └──────┬───────┘   │
│       │              │              │               │            │
│       └──────────────┴──────────────┘               │            │
│                      │                               │            │
│               ┌──────▼──────┐                ┌──────▼──────┐   │
│               │    GORM     │                │  Simulation  │   │
│               │  ORM Layer  │                │   Engine     │   │
│               └──────┬──────┘                └─────────────┘   │
└──────────────────────┼──────────────────────────────────────────┘
                        │
                        ▼
             ┌─────────────────────┐
             │   PostgreSQL 15     │
             │                     │
             │  agencies  routes   │
             │  stops     trips    │
             │  trip_stops shapes  │
             │  settings  logs     │
             └─────────────────────┘
```

---

## 2. CMS CRUD Operation Flow

```
User Action (e.g. "Create Route")
        │
        ▼
  React Component
  (Routes.tsx)
        │
        │  1. Calls api.post('/routes', payload)
        ▼
  Axios HTTP Client
  (api.ts)
        │
        │  POST /api/routes  { id, short_name, ... }
        ▼
  Gin Router
  (backend/main.go)
        │
        │  2. Validates request body
        ▼
  Route Handler
  (backend/handlers/routes.go)
        │
        │  3. db.Create(&route)
        ▼
  GORM ORM
        │
        │  4. INSERT INTO routes VALUES (...)
        ▼
  PostgreSQL
        │
        │  5. Returns created row
        ▼
  GORM → Handler
        │
        │  6. Writes ActivityLog entry
        │  7. Returns JSON 200 { id, short_name, ... }
        ▼
  Axios → React Component
        │
        │  8. Updates local state
        │  9. Map layer re-renders
        ▼
  User sees new route in list + map
```

---

## 3. Route Path Drawing Flow (GIS)

```
User clicks on map
        │
        ▼
  Leaflet onClick handler
  (UnifiedMap.tsx)
        │
        │  1. Emits onMapClick({ lat, lon })
        ▼
  WorkspaceContext
        │
        │  2. If road-snap enabled:
        │     GET external OSRM API
        │     ↳ Returns road-following coordinates
        │     Appends to shape points list
        │
        │  3. If road-snap disabled:
        │     Appends raw click coordinates
        ▼
  Shape state updates
        │
        │  4. Map re-renders polyline in route color
        ▼
  Auto-save (on debounce) or manual Save
        │
        │  5. POST /api/shapes  { shape_id, points: [...] }
        ▼
  Backend bulk-inserts ShapePoints
        │
        ▼
  PostgreSQL (shape_points table)
```

---

## 4. Cascading Schedule Recalculation Flow

```
Scheduler changes Stop #1 departure time
        │
        ▼
  Trips.tsx input handler
        │
        │  1. Updates local trip-stop array in React state
        │  2. Calculates delta (new time - old time)
        ▼
  Flow-Based Timing Engine (client-side)
        │
        │  3. For each subsequent stop (i > 1):
        │     new_arrival[i] = new_departure[i-1] + travel_duration[i]
        │     new_departure[i] = new_arrival[i] + dwell_time[i]
        ▼
  All stop times recalculated in memory
        │
        │  4. PUT /api/trips/:id/stops  { stops: [...updated array] }
        ▼
  Backend bulk-replaces TripStop rows (transaction)
        │
        ▼
  PostgreSQL (trip_stops table)
        │
        ▼
  Response 200 → UI confirms save
```

---

## 5. GTFS Export Flow

```
User clicks "Export GTFS Bundle"
        │
        ▼
  CMS Dashboard
        │
        │  GET /api/export/gtfs
        ▼
  Export Handler (backend)
        │
        │  1. Queries all tables:
        │     SELECT * FROM agencies
        │     SELECT * FROM routes JOIN agencies
        │     SELECT * FROM stops
        │     SELECT * FROM trips JOIN routes
        │     SELECT * FROM trip_stops JOIN stops JOIN trips
        │     SELECT * FROM shape_points
        ▼
  Go archive/zip writer
        │
        │  2. Generates CSV content for each GTFS file:
        │     agency.txt, stops.txt, routes.txt,
        │     trips.txt, stop_times.txt, shapes.txt, calendar.txt
        │
        │  3. Writes files into in-memory ZIP buffer
        ▼
  HTTP Response
  Content-Type: application/zip
  Content-Disposition: attachment; filename="gtfs_export.zip"
        │
        ▼
  Browser downloads ZIP file
        │
        ▼
  User submits to journey planner (Google Maps, etc.)
```

---

## 6. GTFS Realtime Vehicle Positions Flow

```
                    60-second simulation tick
                           │
                           ▼
              Simulation Engine (backend/realtime)
                           │
                           │  1. Reads all active trips with shape_ids
                           │  2. Loads corresponding ShapePoints
                           │  3. Interpolates position along shape
                           │     based on current time in service cycle
                           │  4. Calculates bearing (heading angle)
                           ▼
              In-memory vehicle state map
                           │
                           │  GET /api/realtime/vehicles
                           ▼
              Realtime Handler
                           │
                           │  5. Builds GTFS Realtime FeedMessage
                           │     (protocol buffer encoding)
                           │     For each vehicle:
                           │       FeedEntity {
                           │         id, vehicle.trip.trip_id,
                           │         vehicle.position.{lat, lon, bearing}
                           │       }
                           ▼
              HTTP Response
              Content-Type: application/x-protobuf
                           │
                           │  5-second poll (Web Viewer)
                           ▼
              Web Viewer (MapComponent.tsx)
                           │
                           │  6. Decodes protobuf with protobufjs
                           │  7. Compares new positions to previous
                           │  8. Animates icon movement (lerp interpolation)
                           │  9. Rotates icon to bearing angle
                           ▼
              Passenger sees smooth live bus movement
```

---

## 7. Web Viewer Data Load Flow

```
Passenger opens Web Viewer URL
        │
        ▼
  React App bootstraps
        │
        ├─────────────────────────────────┐
        │                                 │
        ▼                                 ▼
  GET /api/routes              GET /api/stops
  (all routes with colors)     (all stops with coords)
        │                                 │
        ▼                                 ▼
  For each route:              Render stop markers
  GET /api/shapes/bulk         on Leaflet map
  (shape polylines)
        │
        ▼
  Render colored polylines
  on Leaflet map
        │
        ▼
  Map fits to bounds of all routes
        │
        │  Every 5 seconds:
        ▼
  GET /api/realtime/vehicles
  (protobuf binary)
        │
        ▼
  Decode + animate vehicle icons
```

---

## 8. Settings Propagation Flow

```
Admin changes setting in CMS Settings page
        │
        ▼
  SettingsPage.tsx
        │
        │  PUT /api/settings  { key: "autosave_delay", value: "3000" }
        ▼
  Backend Settings Handler
        │
        │  UPSERT INTO settings (key, value) ...
        ▼
  PostgreSQL (settings table)

        ─ ─ ─ ─ ─ ─ ─ ─ ─  10-second poll  ─ ─ ─ ─ ─ ─ ─ ─ ─

  Web Viewer / other CMS tabs
        │
        │  GET /api/settings
        ▼
  WorkspaceContext / SettingsProvider
        │
        │  Updates React context state
        ▼
  Components re-render with new settings
  (e.g. map tile URL or autosave delay changes)
```

---

## 9. Data Integrity — Cascade Delete Flow

```
Admin deletes Agency "Transjakarta"
        │
        ▼
  DELETE /api/agencies/:id
        │
        ▼
  Agency Handler (backend)
        │
        │  BEGIN TRANSACTION
        │
        │  1. Find all Routes WHERE agency_id = id
        │  2. For each Route:
        │     a. Find all Trips WHERE route_id = route.id
        │     b. For each Trip:
        │        - DELETE TripStops WHERE trip_id = trip.id
        │        - Find orphaned shape_ids (not used by other trips)
        │        - DELETE ShapePoints WHERE shape_id IN (orphaned)
        │        - DELETE Trip
        │     c. DELETE Route
        │  3. DELETE Agency
        │
        │  COMMIT TRANSACTION
        ▼
  HTTP 200 — all data removed atomically
```
