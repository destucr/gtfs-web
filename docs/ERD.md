# Entity Relationship Diagram (ERD)

**Project**: GTFS-Web  
**Database**: PostgreSQL 15  
**ORM**: GORM (Go)  
**Last Updated**: 2026-11-03

---

## Mermaid Diagram

```mermaid
erDiagram
    Agency {
        string id PK
        string name
        string url
        string timezone
    }

    Route {
        string id PK
        string agency_id FK
        string short_name
        string long_name
        string color
        string text_color
        int    route_type
    }

    Stop {
        string  id PK
        string  name
        float64 lat
        float64 lon
    }

    Trip {
        string id PK
        string route_id FK
        string service_id
        int    direction_id
        string headsign
        string shape_id
    }

    TripStop {
        uint    id PK
        string  trip_id FK
        string  stop_id FK
        int     sequence
        string  arrival_time
        string  departure_time
    }

    ShapePoint {
        uint    id PK
        string  shape_id
        float64 lat
        float64 lon
        int     sequence
    }

    ActivityLog {
        uint   id PK
        string timestamp
        string action
        string details
    }

    Setting {
        string key PK
        string value
    }

    Agency ||--o{ Route       : "operates"
    Route  ||--o{ Trip        : "has"
    Trip   ||--o{ TripStop    : "contains"
    Stop   ||--o{ TripStop    : "appears_in"
    Trip   }o--o{ ShapePoint  : "follows (shape_id)"
```

---

## Entity Descriptions

### Agency
Represents a transit operator. Maps directly to `agency.txt` in GTFS.

| Column | Type | Notes |
|--------|------|-------|
| id | VARCHAR PK | User-defined identifier (e.g. "transjakarta") |
| name | VARCHAR | Display name |
| url | VARCHAR | Agency website |
| timezone | VARCHAR | IANA timezone string (e.g. "Asia/Jakarta") |

---

### Route
A named transit line operated by an agency. Maps to `routes.txt`.

| Column | Type | Notes |
|--------|------|-------|
| id | VARCHAR PK | User-defined (e.g. "1A") |
| agency_id | VARCHAR FK → Agency.id | Owning agency |
| short_name | VARCHAR | Brief display name (e.g. "1A") |
| long_name | VARCHAR | Full name (e.g. "Blok M – Kota") |
| color | VARCHAR | Hex color without # (e.g. "E53935") |
| text_color | VARCHAR | Hex color for text on route badge |
| route_type | INT | GTFS route type (3 = bus) |

**Cascade**: Deleting a route deletes all its Trips, TripStops, and orphaned ShapePoints.

---

### Stop
A physical bus stop location. Maps to `stops.txt`.

| Column | Type | Notes |
|--------|------|-------|
| id | VARCHAR PK | User-defined (e.g. "blok-m-1") |
| name | VARCHAR | Display name |
| lat | FLOAT8 | WGS84 latitude |
| lon | FLOAT8 | WGS84 longitude |

---

### Trip
A single service run of a route. Maps to `trips.txt`.

| Column | Type | Notes |
|--------|------|-------|
| id | VARCHAR PK | User-defined (e.g. "1A-AM-WD") |
| route_id | VARCHAR FK → Route.id | Parent route |
| service_id | VARCHAR | Calendar service identifier (e.g. "WD" = weekday) |
| direction_id | INT | 0 = outbound, 1 = inbound |
| headsign | VARCHAR | Destination sign text (e.g. "Blok M") |
| shape_id | VARCHAR | FK-by-convention → ShapePoint.shape_id |

**Cascade**: Deleting a trip deletes all its TripStops and orphaned ShapePoints.

---

### TripStop (stop_times in GTFS)
A stop within a trip, with timing and sequence. Maps to `stop_times.txt`.

| Column | Type | Notes |
|--------|------|-------|
| id | UINT PK | Auto-increment |
| trip_id | VARCHAR FK → Trip.id | Parent trip |
| stop_id | VARCHAR FK → Stop.id | The stop being visited |
| sequence | INT | Stop order within the trip (1-based) |
| arrival_time | VARCHAR | HH:MM:SS format |
| departure_time | VARCHAR | HH:MM:SS format |

**Unique constraint**: (trip_id, stop_id, sequence)

---

### ShapePoint
A single point in a route's geographic path. Maps to `shapes.txt`.

| Column | Type | Notes |
|--------|------|-------|
| id | UINT PK | Auto-increment |
| shape_id | VARCHAR | Groups points into a shape (non-FK, by convention matches Trip.shape_id) |
| lat | FLOAT8 | WGS84 latitude |
| lon | FLOAT8 | WGS84 longitude |
| sequence | INT | Point order within the shape |

**Index**: `shape_id` + `sequence` (composite, for fast ordered retrieval)

---

### ActivityLog
Audit trail of all system mutations.

| Column | Type | Notes |
|--------|------|-------|
| id | UINT PK | Auto-increment |
| timestamp | TIMESTAMP | UTC time of action |
| action | VARCHAR | e.g. "Created Route 1A" |
| details | TEXT | Additional context (JSON or plain text) |

---

### Setting
Key-value configuration store.

| Column | Type | Notes |
|--------|------|-------|
| key | VARCHAR PK | Setting identifier (e.g. "autosave_delay", "map_provider") |
| value | TEXT | Setting value as string |

---

## Relationship Summary

| Relationship | Cardinality | Description |
|-------------|-------------|-------------|
| Agency → Route | 1 to many | An agency operates many routes |
| Route → Trip | 1 to many | A route has many service trips |
| Trip → TripStop | 1 to many | A trip visits many stops in order |
| Stop → TripStop | 1 to many | A stop appears in many trips |
| Trip → ShapePoint | 1 to many (by shape_id) | A trip follows a geographic shape |

---

## GTFS File Mapping

| GTFS File | Source Entity/Entities |
|-----------|----------------------|
| `agency.txt` | Agency |
| `stops.txt` | Stop |
| `routes.txt` | Route + Agency |
| `trips.txt` | Trip + Route |
| `stop_times.txt` | TripStop + Stop + Trip |
| `shapes.txt` | ShapePoint |
| `calendar.txt` | Generated from Trip.service_id values |
