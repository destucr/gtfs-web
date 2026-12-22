# CLAUDE.md — Project Rules for GTFS-Web

## Project Context

GTFS-Web is a full-stack transit data management platform built as a final thesis project using the **Extreme Programming (XP)** methodology. It consists of:

- `backend/` — Go 1.24 + Gin + GORM + PostgreSQL 15
- `frontend/cms/` — React 19 + TypeScript + Vite + Tailwind CSS v4 (CMS Dashboard, port 5173)
- `frontend/web/` — React 18 + TypeScript + Vite + Mantine UI (Public Web Viewer, port 3001)
- `docs/` — Living documentation (see below)

---

## Documentation Update Rule

**Every code change that modifies behavior, structure, or APIs must update the relevant document(s) in `docs/` in the same work session.**

Use the table below to determine which documents to update:

| What Changed | Document(s) to Update |
|-------------|----------------------|
| New or modified API endpoint | `docs/PRD.md` (Functional Requirements) + `docs/DATA_FLOW.md` + `bruno/` collection |
| New or changed database model, column, or relationship | `docs/ERD.md` |
| New user-facing feature or changed feature behavior | `docs/USER_STORIES.md` + `docs/ACCEPTANCE_CRITERIA.md` |
| New or changed end-to-end workflow | `docs/USE_CASES.md` |
| Changed startup procedure, environment variable, port, or script | `docs/GUIDE.md` |
| New non-functional requirement (performance, compatibility) | `docs/PRD.md` (NFR section) |
| New persona or changed target user | `docs/PRD.md` (Personas section) |

When updating docs, also update the `Last Updated` date at the top of the file to today's date.

---

## Code Conventions

### Backend (Go)
- Routes registered in `backend/main.go` under `/api` prefix.
- Handlers live in the same file or in `backend/handlers/`.
- All GORM operations use the `db` global from `backend/db/db.go`.
- Write ActivityLog entries for every create/update/delete operation.
- All multi-step database operations must use a transaction.

### Frontend (CMS)
- API calls go through `frontend/cms/src/api.ts` (Axios instance).
- Global state lives in `WorkspaceContext` — do not create parallel context providers.
- Map interactions are handled by `UnifiedMap.tsx` via callbacks from `WorkspaceContext`.
- Font size base is 11px (text-xs/text-sm Tailwind) — do not increase for new components.
- Color palette is zinc-based monochrome — do not introduce new color families.

### Frontend (Web Viewer)
- API calls go through the same base URL as CMS (`VITE_API_BASE_URL`).
- Realtime feed is decoded with `protobufjs` — do not add a second protobuf library.
- Vehicle animation uses CSS/JS interpolation — do not use `setTimeout` polling for animation frames.

---

## XP Practices

- **Small releases**: Implement one User Story at a time. Mark status in `docs/USER_STORIES.md` as `Done` when complete.
- **Acceptance tests first**: Before implementing a story, review its criteria in `docs/ACCEPTANCE_CRITERIA.md`.
- **Simple design**: Do not introduce abstractions beyond what the current story requires.
- **Collective ownership**: Any file can be changed — no "owner" lock-in.
- **Continuous integration**: Run `go build ./...` (backend) and `npm run build` (each frontend) before committing.

---

## Useful Commands

```bash
# Run backend
cd backend && go run main.go

# Run CMS
cd frontend/cms && npm run dev

# Run Web Viewer
cd frontend/web && npm run dev

# Seed sample data
npm run seed

# Validate GTFS export
npm run validate:gtfs

# Build for production
npm run build:cms:porto
npm run build:web:porto
```

---

## Documentation Files

- `docs/INDEX.md` — Navigation index for all docs
- `docs/GUIDE.md` — Startup and environment setup guide
- `docs/PRD.md` — Product Requirements Document
- `docs/USER_STORIES.md` — XP User Stories with story points and status
- `docs/ACCEPTANCE_CRITERIA.md` — Given/When/Then acceptance criteria
- `docs/USE_CASES.md` — End-to-end use case scenarios
- `docs/ERD.md` — Entity Relationship Diagram (Mermaid)
- `docs/DATA_FLOW.md` — Data flow diagrams for all major operations
