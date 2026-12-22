# Acceptance Criteria

**Project**: GTFS-Web  
**Methodology**: Extreme Programming (XP)  
**Last Updated**: 2026-11-03

Each section maps to a User Story in `USER_STORIES.md`. Criteria are written as testable conditions using Given/When/Then format.

---

## AC-01 — Create Agency (US-01)

**Given** the CMS Agencies page is open  
**When** the user fills in name, URL, timezone and submits  
**Then**  
- The agency appears in the agencies list immediately.  
- `POST /api/agencies` returns HTTP 200 with the created entity.  
- The entry is persisted in the database after a page refresh.

---

## AC-02 — Edit Agency (US-02)

**Given** an existing agency is displayed  
**When** the user changes the name and saves  
**Then**  
- The updated name is shown in the list without a full page reload.  
- `PUT /api/agencies/:id` returns HTTP 200.  
- The change appears in the activity log.

---

## AC-03 — Delete Agency with Cascade (US-03)

**Given** an agency with at least one route and trip exists  
**When** the user deletes the agency  
**Then**  
- The agency, all its routes, trips, and trip-stops are removed from the database.  
- `DELETE /api/agencies/:id` returns HTTP 200.  
- No orphaned route or trip records remain.

---

## AC-04 — Add Stop via Map Click (US-04)

**Given** the CMS Stops page is open and "Add Stop" mode is active  
**When** the user clicks a location on the map  
**Then**  
- A new stop marker appears at the clicked coordinates.  
- The stop form populates with the latitude and longitude.  
- The stop is saved after the user confirms the name.

---

## AC-05 — Edit Stop (US-05)

**Given** an existing stop is selected  
**When** the user changes the stop name or drags the marker to a new position  
**Then**  
- The list and map reflect the update immediately.  
- `PUT /api/stops/:id` returns HTTP 200.

---

## AC-06 — View Stop Timetable (US-06)

**Given** a stop that belongs to at least one trip  
**When** the user opens the stop detail and views scheduled times  
**Then**  
- All arrival and departure times for that stop are listed, grouped by route and trip.  
- `GET /api/stops/:id/times` returns the correct data.

---

## AC-07 — Assign Stop to Routes (US-07)

**Given** a stop and at least one route exist  
**When** the user assigns the stop to a route  
**Then**  
- The route appears in the stop's route list.  
- `PUT /api/stops/:id/routes` returns HTTP 200.

---

## AC-08 — Create Route (US-08)

**Given** at least one agency exists  
**When** the user creates a route with short name, long name, and a hex color  
**Then**  
- The route appears in the route list with the correct color badge.  
- `POST /api/routes` returns HTTP 200.

---

## AC-09 — Draw Route Path (US-09)

**Given** a route is selected in the CMS Route Studio  
**When** the user clicks three or more points on the map  
**Then**  
- Shape markers appear at each clicked point.  
- A polyline connects the points in the route's display color.  
- Shape data is persisted via `POST /api/shapes`.

---

## AC-10 — Road-Snapping Path Construction (US-10)

**Given** "Auto-snap to roads" is enabled on the Route Studio  
**When** the user clicks two points on different streets  
**Then**  
- The polyline follows the road network between the two points.  
- The path does not cut through buildings or pedestrian-only areas.

---

## AC-11 — Drag Shape Points (US-11)

**Given** a route has existing shape points  
**When** the user drags a shape point to a new location  
**Then**  
- The polyline updates in real time.  
- The updated coordinates are saved to the backend.

---

## AC-12 — Delete Route with Cascade (US-12)

**Given** a route with trips, trip-stops, and shapes exists  
**When** the user deletes the route  
**Then**  
- The route and all associated entities are removed.  
- `DELETE /api/routes/:id` returns HTTP 200.  
- No orphaned shape_points remain in the database.

---

## AC-13 — Create Trip (US-13)

**Given** a route exists  
**When** the user creates a trip with a headsign and service ID  
**Then**  
- The trip appears in the trips list associated with the correct route.  
- `POST /api/trips` returns HTTP 200.

---

## AC-14 — Add Stops to Trip (US-14)

**Given** a trip and at least two stops exist  
**When** the user adds stops to the trip in sequence  
**Then**  
- Stops are listed in the correct order in the trip detail.  
- `POST /api/trips/:id/stops` returns HTTP 200.  
- Each stop has a unique sequence number.

---

## AC-15 — Set Stop Times (US-15)

**Given** a trip has stops assigned  
**When** the user sets arrival and departure times for each stop  
**Then**  
- Times are saved and appear correctly in the trip stop list.  
- Times are exported correctly in `stop_times.txt`.

---

## AC-16 — Cascading Schedule Recalculation (US-16)

**Given** a trip with 5 stops has all times set  
**When** the user changes the arrival time of stop #1  
**Then**  
- All downstream stop times (stop #2 through #5) update automatically based on existing travel durations.  
- No manual re-entry is required.  
**When** the user changes the travel duration between stop #2 and #3  
**Then**  
- Stop #3 through #5 times update; stop #1 and #2 are unchanged.

---

## AC-17 — Download GTFS Bundle (US-17)

**Given** the system has at least one agency, route, trip, stop, and shape  
**When** the user clicks "Export GTFS Bundle" on the Dashboard  
**Then**  
- A ZIP file downloads immediately.  
- The ZIP contains exactly: `agency.txt`, `stops.txt`, `routes.txt`, `trips.txt`, `stop_times.txt`, `shapes.txt`, `calendar.txt`.  
- Each file has the correct GTFS header row.  
- Data in each file matches the database records.

---

## AC-18 — GTFS Validation (US-18)

**Given** a GTFS bundle has been exported  
**When** the bundle is run through the official GTFS validator (`npm run validate:gtfs`)  
**Then**  
- Zero critical (ERROR level) violations are reported.

---

## AC-19 — Serve Vehicle Positions Feed (US-19)

**Given** the backend is running with trips and shapes seeded  
**When** a client requests `GET /api/realtime/vehicles`  
**Then**  
- The response is a valid GTFS Realtime FeedMessage in binary protobuf format.  
- Each vehicle entity has: `id`, `vehicle.position.latitude`, `vehicle.position.longitude`, `vehicle.position.bearing`, `vehicle.trip.trip_id`.  
- Positions are updated on a 60-second simulation cycle.

---

## AC-20 — Smooth Vehicle Animation (US-20)

**Given** the Web Viewer is open and vehicle positions are available  
**When** the vehicle positions feed is polled every 5 seconds  
**Then**  
- Vehicle icons move smoothly on the map (CSS/JS interpolation, no teleporting).  
- Icons rotate to reflect the current bearing.

---

## AC-21 — View All Routes on Map (US-21)

**Given** the Web Viewer is opened in a browser  
**When** the map finishes loading  
**Then**  
- All active routes are rendered as colored polylines.  
- All stops are rendered as markers.  
- The map fits the bounds of all visible routes.

---

## AC-22 — Focus on Single Route (US-22)

**Given** multiple routes are displayed  
**When** the user selects a route from the list  
**Then**  
- The selected route polyline is highlighted (full opacity).  
- All other route polylines are faded (reduced opacity).  
- The map zooms/pans to fit the selected route.

---

## AC-23 — Search Stops and Routes (US-23)

**Given** the search bar is visible on the Web Viewer  
**When** the user types a stop or route name  
**Then**  
- Matching results appear within 300 ms.  
- Selecting a result pans the map to that stop or route.

---

## AC-24 — Toggle Dark Mode (US-24) — Removed

Removed on 2026-11-03: dark mode no longer exists in the Web Viewer or the CMS. Both always use the light theme. There is no theme toggle, no dark map variant, and no `dark_mode` setting.

---

## AC-25 — Activity Audit Log (US-25)

**Given** data changes have been made in the CMS  
**When** the user opens the Dashboard  
**Then**  
- The last 50 changes are listed in reverse chronological order.  
- Each entry shows: action type, entity name, and timestamp.  
- `GET /api/activity-logs` returns the data correctly.

---

## AC-26 — Application Settings (US-26)

**Given** the Settings page is open  
**When** the user changes a setting (e.g. map provider) and saves  
**Then**  
- The setting is persisted via `PUT /api/settings`.  
- The change takes effect without a full page reload.  
- The setting value is returned correctly by `GET /api/settings`.

---

## AC-27 — High-Density CMS Workspace (US-27)

**Given** the CMS is open at a 1280×768 viewport  
**When** any CMS page is displayed  
**Then**  
- Base font size is 11px or text-xs/text-sm Tailwind classes.  
- The sidebar is fixed at 320px; no horizontal scrollbar appears.  
- The map occupies the remaining horizontal space.  
- Color palette is zinc-based (monochromatic).

---

## AC-28 — Maintenance Mode (US-28)

**Given** Firebase Remote Config parameter `is_maintenance` is set to `true` and published  
**When** the user opens the CMS Dashboard or Web Viewer  
**Then**
- Only the maintenance page is displayed (no CMS navigation/workspace and no Web Viewer map are mounted).
- The maintenance page shows a status message and reload button.
- When `is_maintenance` is set back to `false` and published, the normal application is shown again on the next refresh/reload.
