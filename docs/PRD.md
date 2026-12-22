# Product Requirements Document (PRD)

**Project**: GTFS-Web  
**Methodology**: Extreme Programming (XP)  
**Author**: Destu Cikal  
**Institution**: Final Thesis  
**Last Updated**: 2026-11-03

---

## 1. Overview

GTFS-Web is an open-source, browser-based platform for managing and publishing public transit data in the General Transit Feed Specification (GTFS) format. It provides two user-facing applications:

- **CMS Dashboard** — a high-density GIS workspace for transit data operators to create and maintain agencies, routes, stops, trips, and schedules.
- **Web Viewer** — a public-facing real-time map for passengers to discover routes and track live vehicle positions.

The system targets small-to-medium transit agencies that lack access to enterprise GIS tools but need GTFS-compliant data for integration with third-party platforms (Google Maps, Apple Maps, trip planners).

---

## 2. Problem Statement

Small transit agencies often manage route and schedule data in spreadsheets or proprietary tools that do not produce GTFS output. This creates friction when trying to publish data to journey-planning platforms. Existing open-source GTFS editors are either too complex, require local GIS software, or provide no real-time data component.

---

## 3. Goals

| # | Goal | Priority |
|---|------|----------|
| G1 | Enable non-technical operators to manage full GTFS datasets via a web UI | Must Have |
| G2 | Export GTFS-compliant ZIP bundles on demand | Must Have |
| G3 | Display live vehicle positions derived from GTFS Realtime feed | Must Have |
| G4 | Provide a public map interface for passenger consumption | Must Have |
| G5 | Support road-following route path construction | Should Have |
| G6 | Support multiple agencies in a single installation | Should Have |
| G7 | Provide a high-density, keyboard-driven UI for power users | Nice to Have |

---

## 4. Non-Goals

- Mobile native app (iOS/Android)
- User authentication and role-based access control (future scope)
- Automated GTFS ingestion from external feeds
- Turn-by-turn navigation
- Fare calculation

---

## 5. Personas

### 5.1 Transit Planner (Primary CMS User)
- Plans and modifies bus routes geographically.
- Needs to draw route paths that follow roads, add/remove stops, and define trips.
- Values speed and visual accuracy over raw data entry.

### 5.2 Transit Scheduler (Primary CMS User)
- Creates and maintains timetables.
- Needs cascading schedule recalculation when departure times change.
- Values accuracy and the ability to manage many stops per trip efficiently.

### 5.3 Data Manager / Administrator
- Responsible for GTFS bundle exports and multi-agency configuration.
- Needs confidence that exported data is standards-compliant.
- Values audit trails and system settings.

### 5.4 Passenger (Web Viewer User)
- Wants to see live bus positions and route paths on a map.
- Values simplicity, speed, and reliability.
- Primary mobile browser user.

---

## 6. Functional Requirements

### 6.1 Agency Management
- FR-01: Create, read, update, and delete transit agencies.
- FR-02: Each agency has: name, website URL, timezone.
- FR-03: Deleting an agency cascades to all its routes, trips, and trip-stops.

### 6.2 Stop Management
- FR-04: Create, read, update, and delete bus stops.
- FR-05: Each stop has: name, latitude, longitude.
- FR-06: Stops can be placed via map click or coordinate input.
- FR-07: View which routes service a given stop.
- FR-08: View scheduled arrival/departure times at a stop.

### 6.3 Route Management
- FR-09: Create, read, update, and delete routes.
- FR-10: Each route has: short name, long name, display color, text color, route type, and parent agency.
- FR-11: Draw a route path (shape) by clicking on the map.
- FR-12: Toggle road-snapping (OSRM) to auto-follow road geometry.
- FR-13: Drag shape points to adjust path.
- FR-14: Deleting a route cascades to its trips, trip-stops, and orphaned shapes.

### 6.4 Trip & Schedule Management
- FR-15: Create, read, update, and delete trips within a route.
- FR-16: Each trip has: headsign, service ID, direction ID, and shape reference.
- FR-17: Add stops to a trip with a sequence order.
- FR-18: Set arrival and departure times per stop-in-trip.
- FR-19: Changing start time propagates downstream to all subsequent stop times.
- FR-20: Changing travel duration between two stops propagates downstream.

### 6.5 GTFS Export
- FR-21: Generate a GTFS-compliant ZIP bundle on demand.
- FR-22: Bundle contains: `agency.txt`, `stops.txt`, `routes.txt`, `trips.txt`, `stop_times.txt`, `shapes.txt`, `calendar.txt`.
- FR-23: All files conform to the GTFS Static specification.

### 6.6 GTFS Realtime
- FR-24: Serve a GTFS Realtime vehicle positions feed (protobuf format).
- FR-25: Vehicle positions are simulated/interpolated along trip shapes on a 60-second cycle.
- FR-26: Web Viewer polls the feed every 5 seconds.

### 6.7 Public Web Viewer
- FR-27: Display all active routes as polylines on a fullscreen map.
- FR-28: Display all stops as markers.
- FR-29: Display live vehicle positions with directional bearing rotation.
- FR-30: Allow passengers to select a route to focus the map view.
- FR-31: Search for stops or routes by name.

### 6.8 System Settings
- FR-32: Configure map tile provider (OSM, satellite, etc.).
- FR-33: ~~Toggle dark mode.~~ Removed on 2026-11-03; the apps use the light theme only.
- FR-34: Configure autosave delay.

### 6.9 Activity Log
- FR-35: Record all create/update/delete operations with timestamp and details.
- FR-36: Display the last 50 activity log entries on the dashboard.

---

## 7. Non-Functional Requirements

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-01 | API response time for list endpoints | < 200 ms |
| NFR-02 | GTFS export generation | < 2 seconds for up to 100 routes |
| NFR-03 | Realtime feed latency | < 5 seconds end-to-end |
| NFR-04 | CMS must function at 1280×768 viewport | No horizontal scroll |
| NFR-05 | Web Viewer must be usable on mobile (375px width) | Responsive layout |
| NFR-06 | All data operations must be transactional | No partial writes |
| NFR-07 | GTFS export must pass official GTFS validator | Zero critical errors |

---

## 8. Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Go 1.24, Gin, GORM |
| Database | PostgreSQL 15 |
| CMS Frontend | React 19, TypeScript, Vite, Tailwind CSS v4, React-Leaflet |
| Web Frontend | React 18, TypeScript, Vite, Mantine UI, React-Leaflet |
| Containerization | Docker, Docker Compose |
| Realtime Protocol | GTFS Realtime (Protocol Buffers v2) |
| Path Routing | OSRM (external API) |

---

## 9. Constraints

- No external authentication service (thesis scope).
- OSRM road-snapping depends on internet connectivity.
- Map tiles require internet access.
- Database must be PostgreSQL (GORM driver and PostGIS targeted).

---

## 10. Success Metrics

| Metric | Target |
|--------|--------|
| GTFS export passes validator | 100% |
| Round-trip CRUD latency | < 500 ms |
| Web Viewer time-to-first-map | < 3 seconds |
| CMS usable without training | Users complete core workflows in < 10 minutes |
