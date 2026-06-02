# Use Case Scenarios

**Project**: GTFS-Web  
**Methodology**: Extreme Programming (XP)  
**Last Updated**: 2026-05-26

Use cases describe end-to-end workflows. Each maps to one or more User Stories.

---

## UC-01: Onboard a New Transit Agency

**Actor**: Data Manager  
**Related Stories**: US-01, US-08, US-04, US-13, US-17  
**Precondition**: System is running; no agencies exist yet.

### Main Flow
1. Data Manager opens the CMS and navigates to **Agencies**.
2. Clicks **Add Agency**, enters name (e.g. "Transjakarta"), URL, timezone → submits.
3. Navigates to **Routes**, clicks **New Route**.
4. Sets short name ("1A"), long name, display color (#E53935), associates the new agency → saves.
5. Navigates to **Stops**, activates "Add Stop" mode.
6. Clicks five locations on the map representing bus stops → names each one.
7. Navigates to **Routes → Route Studio**, selects route "1A" → opens Path tab.
8. Clicks waypoints along the intended corridor. Road-snapping fills in the geometry.
9. Navigates to **Trips**, creates a trip for route "1A" (headsign "Blok M", service_id "WD").
10. Adds the five stops to the trip in order, sets arrival and departure times for each.
11. Returns to **Dashboard**, clicks **Export GTFS Bundle** → downloads ZIP.

### Outcome
A GTFS-compliant bundle is ready for submission to Google Maps or a local journey planner.

### Alternative Flow — Road-Snapping Unavailable
At step 8, if OSRM is unreachable, the path is drawn as straight lines between waypoints. The planner can manually drag shape points to correct the geometry.

---

## UC-02: Reschedule a Trip After a Timetable Change

**Actor**: Transit Scheduler  
**Related Stories**: US-15, US-16  
**Precondition**: Trip "1A-AM" exists with 8 stops and times set.

### Main Flow
1. Scheduler opens **Trips** → selects trip "1A-AM".
2. Selects the Stops tab.
3. Changes the departure time of Stop #1 from 06:00 to 06:15.
4. System automatically recalculates all downstream arrival/departure times using existing travel durations.
5. Scheduler reviews the updated schedule, confirms correctness.
6. Clicks **Save** — changes are persisted via `PUT /api/trips/:id/stops`.

### Outcome
All 8 stop times are updated in under 1 second with zero manual arithmetic.

### Alternative Flow — Partial Adjustment
1. Scheduler wants only to increase dwell time between Stop #3 and #4.
2. Changes the travel duration field between those two stops.
3. Only Stop #4 through #8 times update; Stops #1–#3 remain unchanged.

---

## UC-03: Passenger Finds a Bus Route

**Actor**: Passenger  
**Related Stories**: US-21, US-22, US-23, US-24  
**Precondition**: Web Viewer is open; at least one route with shape and stops exists.

### Main Flow
1. Passenger opens the Web Viewer URL on a smartphone browser.
2. Fullscreen map loads with all route polylines and stop markers.
3. Passenger taps the search icon and types "Blok M".
4. A dropdown shows matching stops and routes.
5. Passenger selects stop "Blok M Koridor 1" → map pans and zooms to that stop.
6. Passenger taps route "1A" in the route list → route is highlighted, others are faded.
7. Live bus icons appear on the route, moving with directional bearing.

### Outcome
Passenger knows which bus to take and can track its approach in real time.

### Alternative Flow — Night Use
1. Passenger taps the dark mode toggle (moon icon).
2. Map tiles switch to a dark variant; panel background darkens.
3. Experience is comfortable in low-light conditions.

---

## UC-04: Export and Validate GTFS Data

**Actor**: Data Manager  
**Related Stories**: US-17, US-18  
**Precondition**: Full dataset exists (agency, routes, trips, stops, shapes, times).

### Main Flow
1. Data Manager opens **Dashboard** in the CMS.
2. Clicks **Export GTFS Bundle**.
3. Browser downloads `gtfs_export.zip`.
4. Data Manager runs `npm run validate:gtfs` in the terminal.
5. Validator reports zero ERROR-level issues.
6. Data Manager submits the ZIP to Google Transit Partner Dashboard.

### Outcome
GTFS data is accepted by the third-party platform.

### Alternative Flow — Validation Fails
1. Validator reports a missing `calendar.txt` or malformed time format.
2. Data Manager corrects the issue in the CMS (e.g. sets service dates on trips).
3. Re-exports and re-validates until zero errors remain.

---

## UC-05: Monitor System Activity

**Actor**: Administrator  
**Related Stories**: US-25  
**Precondition**: Several data changes have been made during the day.

### Main Flow
1. Administrator opens the CMS Dashboard.
2. Scrolls to the Activity Log widget.
3. Sees the last 50 actions: "Created Route 1A", "Updated Stop Blok M", "Deleted Trip 1A-PM", etc.
4. Each entry shows the action type, entity, and timestamp.

### Outcome
Administrator confirms that all expected changes were made and can identify any unintended modifications.

---

## UC-06: Configure System Settings

**Actor**: Administrator  
**Related Stories**: US-26  
**Precondition**: System is deployed on a server with a satellite tile provider available.

### Main Flow
1. Administrator navigates to **Settings** in the CMS.
2. Changes **Map Tile Provider** from OSM to a satellite URL.
3. Changes **Dark Mode** to enabled by default.
4. Sets **Autosave Delay** to 2000 ms.
5. Saves settings.
6. All connected CMS clients update to the new tile layer within 10 seconds (polling interval).

### Outcome
The map switches to satellite view across all active browser sessions.

---

## UC-07: Manage Multiple Agencies

**Actor**: Administrator  
**Related Stories**: US-01, US-02, US-03  
**Precondition**: Platform is shared between two transit operators.

### Main Flow
1. Administrator creates "Agency A" and "Agency B".
2. Creates routes for Agency A and routes for Agency B.
3. Both agencies' routes appear on the public Web Viewer.
4. GTFS export includes both agencies in `agency.txt` and their respective routes.

### Outcome
A single GTFS-Web installation serves multiple operators in one bundle.

### Alternative Flow — Agency Decommissioned
1. Administrator deletes Agency B.
2. All routes, trips, stops, and shapes belonging solely to Agency B are removed via cascade.
3. Agency A's data is unaffected.

---

## UC-08: Real-Time Vehicle Tracking Integration

**Actor**: System / Third-Party Consumer  
**Related Stories**: US-19, US-20  
**Precondition**: Backend is running with trips and shapes seeded.

### Main Flow
1. A GTFS-RT consumer (Web Viewer or third-party app) calls `GET /api/realtime/vehicles`.
2. Backend returns a valid GTFS Realtime FeedMessage in binary protobuf format.
3. Consumer decodes the message and extracts vehicle positions.
4. Consumer renders vehicle icons at the reported coordinates with directional bearing.
5. Consumer repeats the request every 5 seconds for live updates.

### Outcome
Live vehicle positions are displayed with smooth animation and correct heading arrows.
