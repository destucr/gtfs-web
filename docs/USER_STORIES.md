# User Stories

**Project**: GTFS-Web  
**Methodology**: Extreme Programming (XP)  
**Last Updated**: 2026-11-03

Stories are sized in XP story points (1 = half day, 2 = one day, 3 = two days).

---

## Epic 1: Agency Management

### US-01 — Create Agency
**As a** Data Manager,  
**I want to** add a new transit agency with a name, URL, and timezone,  
**So that** I can associate routes and operators under a named organization.  
**Story Points**: 1  
**Status**: Done

### US-02 — Edit Agency
**As a** Data Manager,  
**I want to** update an agency's details,  
**So that** the exported GTFS always reflects the latest organizational information.  
**Story Points**: 1  
**Status**: Done

### US-03 — Delete Agency
**As a** Data Manager,  
**I want to** remove an agency and all its associated data,  
**So that** decommissioned operators don't pollute the system.  
**Story Points**: 1  
**Status**: Done  
**Note**: Cascades to routes → trips → trip-stops.

---

## Epic 2: Stop Management

### US-04 — Add Stop via Map Click
**As a** Transit Planner,  
**I want to** click a location on the map to create a new stop,  
**So that** stop placement is geographically accurate without manual coordinate entry.  
**Story Points**: 2  
**Status**: Done

### US-05 — Edit Stop Details
**As a** Transit Planner,  
**I want to** update a stop's name or position,  
**So that** I can correct errors after initial data entry.  
**Story Points**: 1  
**Status**: Done

### US-06 — View Stop Timetable
**As a** Transit Planner,  
**I want to** see all scheduled arrival and departure times at a stop,  
**So that** I can identify service gaps or overcrowding at a given location.  
**Story Points**: 2  
**Status**: Done

### US-07 — Assign Stop to Routes
**As a** Transit Planner,  
**I want to** associate a stop with one or more routes,  
**So that** passengers know which buses serve that location.  
**Story Points**: 2  
**Status**: Done

---

## Epic 3: Route Design (GIS)

### US-08 — Create Route with Color
**As a** Transit Planner,  
**I want to** create a new route and assign it a display color and short name,  
**So that** the route is visually distinguishable on the map and in the GTFS export.  
**Story Points**: 1  
**Status**: Done

### US-09 — Draw Route Path on Map
**As a** Transit Planner,  
**I want to** click points on the map to trace the physical path of a route,  
**So that** the exported shapes.txt accurately represents the bus corridor.  
**Story Points**: 3  
**Status**: Done

### US-10 — Road-Snapping Path Construction
**As a** Route Designer,  
**I want** my clicked waypoints to automatically follow road geometry (via OSRM),  
**So that** the route path doesn't cut through buildings or off-road areas.  
**Story Points**: 3  
**Status**: Done

### US-11 — Drag Shape Points
**As a** Transit Planner,  
**I want to** drag individual shape points to fine-tune the route path,  
**So that** I can correct the auto-snapped path without redrawing from scratch.  
**Story Points**: 2  
**Status**: Done

### US-12 — Delete Route with Cascade
**As a** Data Manager,  
**I want to** delete a route and have all related trips and shapes removed automatically,  
**So that** no orphaned data remains in the database.  
**Story Points**: 1  
**Status**: Done

---

## Epic 4: Trip & Schedule Management

### US-13 — Create Trip
**As a** Transit Scheduler,  
**I want to** create a new trip for a route with a headsign and service ID,  
**So that** I can define individual service runs (e.g. AM peak, PM peak).  
**Story Points**: 1  
**Status**: Done

### US-14 — Add Stops to Trip in Order
**As a** Transit Scheduler,  
**I want to** add stops to a trip in a defined sequence,  
**So that** the stop_times.txt export reflects the correct boarding order.  
**Story Points**: 2  
**Status**: Done

### US-15 — Set Arrival and Departure Times
**As a** Transit Scheduler,  
**I want to** set arrival and departure times for each stop within a trip,  
**So that** passengers can rely on accurate timetable information.  
**Story Points**: 2  
**Status**: Done

### US-16 — Cascading Schedule Recalculation
**As a** Transit Scheduler,  
**I want to** change the start time of a trip and have all subsequent stop times update automatically,  
**So that** I don't have to manually recalculate each stop when rescheduling.  
**Story Points**: 3  
**Status**: Done

---

## Epic 5: GTFS Export

### US-17 — Download GTFS Bundle
**As a** Data Manager,  
**I want to** click a single button to download a GTFS-compliant ZIP file,  
**So that** I can submit our data to Google Maps, Apple Maps, or any GTFS-consuming platform.  
**Story Points**: 3  
**Status**: Done

### US-18 — GTFS Validation
**As a** Data Manager,  
**I want to** validate that the exported GTFS bundle has no critical errors,  
**So that** I am confident third-party platforms will accept the data.  
**Story Points**: 2  
**Status**: Done

---

## Epic 6: GTFS Realtime Feed

### US-19 — Serve Vehicle Positions Feed
**As a** System Administrator,  
**I want** the backend to serve a GTFS Realtime vehicle positions endpoint,  
**So that** any GTFS-RT consumer can receive live bus positions from our system.  
**Story Points**: 3  
**Status**: Done

### US-20 — Smooth Vehicle Animation
**As a** Passenger,  
**I want** bus icons on the public map to move smoothly with correct bearing,  
**So that** the real-time view feels accurate and polished.  
**Story Points**: 2  
**Status**: Done

---

## Epic 7: Public Web Viewer

### US-21 — View All Routes on Map
**As a** Passenger,  
**I want to** see all active bus routes drawn on a fullscreen map,  
**So that** I can understand the network coverage at a glance.  
**Story Points**: 2  
**Status**: Done

### US-22 — Focus on a Single Route
**As a** Passenger,  
**I want to** select a route to highlight it and fade all others,  
**So that** I can follow a specific line without visual clutter.  
**Story Points**: 2  
**Status**: Done

### US-23 — Search Stops and Routes
**As a** Passenger,  
**I want to** search by stop name or route name,  
**So that** I can quickly navigate to my bus stop or route without scrolling the map.  
**Story Points**: 2  
**Status**: Done

### US-24 — Toggle Dark Mode
**As a** Passenger,  
**I want to** switch between light and dark map themes,  
**So that** the map is comfortable to read at night.  
**Story Points**: 1  
**Status**: Removed (2026-11-03) — dark mode was taken out of the Web Viewer and the CMS; both always use the light theme.

---

## Epic 8: System & UX

### US-25 — Activity Audit Log
**As an** Administrator,  
**I want to** see a chronological list of all data changes,  
**So that** I can trace who changed what and when.  
**Story Points**: 2  
**Status**: Done

### US-26 — Application Settings
**As an** Administrator,  
**I want to** configure map tile provider and autosave delay from a settings page,  
**So that** I can adapt the platform to different deployment environments.  
**Story Points**: 1  
**Status**: Done

### US-27 — High-Density CMS Workspace
**As a** Power User,  
**I want** the CMS to use a compact, monochromatic layout with small typography,  
**So that** I can work with large datasets without excessive scrolling.  
**Story Points**: 3  
**Status**: Done

### US-28 — Maintenance Mode (Remote Config)
**As an** Administrator,  
**I want** to enable a maintenance flag from Firebase Remote Config,  
**So that** both the CMS and public Web Viewer show only a maintenance page while updates are in progress.  
**Story Points**: 1  
**Status**: Done
