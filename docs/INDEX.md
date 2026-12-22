# Documentation Index

**Project**: GTFS-Web  
**Methodology**: Extreme Programming (XP)  
**Last Updated**: 2026-11-03

---

## Documents

| Document | Description |
|----------|-------------|
| [GUIDE.md](GUIDE.md) | Startup guide — how to run backend, CMS, and Web Viewer locally |
| [PRD.md](PRD.md) | Product Requirements Document — goals, personas, functional and non-functional requirements |
| [USER_STORIES.md](USER_STORIES.md) | XP User Stories — all 27 stories across 8 epics with story points and status |
| [ACCEPTANCE_CRITERIA.md](ACCEPTANCE_CRITERIA.md) | Given/When/Then acceptance criteria for every user story |
| [USE_CASES.md](USE_CASES.md) | End-to-end use case scenarios (main and alternative flows) |
| [ERD.md](ERD.md) | Entity Relationship Diagram — all database entities, columns, and relationships |
| [DATA_FLOW.md](DATA_FLOW.md) | Data flow diagrams for all major operations (CRUD, export, realtime, cascade) |
| [GUIDE.md#api-collection-bruno](GUIDE.md#api-collection-bruno) | Bruno collection in `bruno/` with every backend endpoint, environment and test |
| [GUIDE.md#black-box-test-api](GUIDE.md#black-box-test-api) | `testing/scripts/blackbox_test.sh`: API-level acceptance tests for Tabel 4.21 |
| [UAT.md](UAT.md) | Draft User Acceptance Test: participants, task sheet, SUS questionnaire, interview, where it goes in the thesis |

---

## Quick Reference

**Backend API**: `http://localhost:8080/api`  
**CMS Dashboard**: `http://localhost:5173`  
**Web Viewer**: `http://localhost:3001`

---

## Documentation Update Policy

Whenever a code change affects any of the items below, the corresponding document(s) **must** be updated in the same commit:

| Change Type | Update Required |
|------------|----------------|
| New API endpoint or changed endpoint signature | `PRD.md` (FR section) + `DATA_FLOW.md` + `bruno/` collection |
| New database model, column, or relationship | `ERD.md` |
| New user-facing feature | `USER_STORIES.md` + `ACCEPTANCE_CRITERIA.md` |
| New use case or changed workflow | `USE_CASES.md` |
| Changed startup procedure, env var, or port | `GUIDE.md` |
| New non-functional requirement | `PRD.md` (NFR section) |

See `CLAUDE.md` in the project root for the automated enforcement rule.
