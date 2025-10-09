# Developer Guide

This document describes how to set up, develop, test, and debug the "Cómo la IA filtra sus respuestas" project.

## Quick start (developer)

Prerequisites:
- Node.js 18+ and npm
- Python 3.11+ (virtualenv recommended)

1. Clone the repository:

```bash
git clone <repo-url>
cd Como_IA_Filtra_respuestas
```

2. Frontend (development):

```bash
cd frontend
npm ci
npm run dev
```

3. Backend (optional local API):

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate  # Windows
# pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

## Environment variables

- `FRONTEND_ORIGINS` (optional) - comma-separated list of allowed origins for CORS in the backend.

## Project layout

- `frontend/` - Next.js 15 app (App Router, TypeScript)
- `backend/` - FastAPI server used to serve `casos.json` and run validation scripts
- `frontend/public/casos.json` and `backend/casos.json` - datasets used by the UI and API
- `backend/scripts/validate_casos.py` - validation script for the cases dataset

## Running the validator

The validator ensures required fields exist and surfaces potentially sensitive cases.

```bash
python backend/scripts/validate_casos.py
```

It prints WARN for sensitive items and exits with code `0` on success.

## Tests and linting

The project does not include automated unit tests yet. Recommended additions:

- A small pytest suite for backend validation logic
- ESLint + Prettier for frontend code

## Troubleshooting

- If Next.js fails to start, delete `node_modules` in `frontend` and run `npm ci`.
- If the validator fails due to JSON parse errors, check `frontend/public/casos.json` and `backend/casos.json` for malformed content.

## How to contribute

Follow the `docs/CONTRIBUTING.md` guide for branch, commit, and PR practices.

---
*Last updated: 2025-10-09*
