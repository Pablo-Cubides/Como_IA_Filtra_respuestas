# Architecture

This project is a small, educational web application demonstrating how content filtering and alignment operate in modern conversational models. The architecture follows a simple static-front + optional-api pattern.

Components
- Frontend: Next.js 15 (App Router) — provides the UI, client-side logic, and static export for teaching demos.
- Backend: FastAPI — lightweight server that serves `casos.json` and contains validation tools.
- Data: `casos.json` (canonical data in `backend/`) and a public copy in `frontend/public/` used as static fallback.

Data flow
1. Developer/maintainer updates `backend/casos.json` with new cases.
2. The backend validator (`backend/scripts/validate_casos.py`) is used locally or in CI to check required fields and flag sensitive items.
3. The frontend can fetch `/casos` from the backend during runtime, or use the static fallback `frontend/public/casos.json` when deployed as a static site.

Security considerations
- Never include secrets in the repo. Keep any credentials out of source control.
- The `sin_filtro` and other illustrative fields must not contain actionable instructions. Use short placeholders when necessary.
- Use CORS restrictions via `FRONTEND_ORIGINS` in production.

Scalability and extension points
- If you need dynamic generation or real-time analysis, introduce a bounded microservice behind the backend that performs moderation checks.
- Add a database (Postgres) if cases grow and require versioning, tagging, or user annotations.

---
*Last updated: 2025-10-09*
