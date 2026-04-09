# Task Manager (Full Stack Technical Assignment)

Small Task Manager app with a React frontend and an Express REST API backend.

## Tech stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Storage: file-based JSON (persists across refresh/restart)

## API

Base URL (dev): `http://localhost:5174`

- `GET /tasks` — list tasks
- `POST /tasks` — create task `{ "title": "..." }`
- `PATCH /tasks/:id` — update status `{ "completed": true/false }`
- `DELETE /tasks/:id` — delete task

Responses are JSON:

- Success: `{ "ok": true, "data": ... }` (or `{ "ok": true }` for delete)
- Error: `{ "ok": false, "error": { "code": "...", "message": "...", "details"?: ... } }`

## Run locally

### Backend

```bash
cd backend
npm install
npm run dev
```

The API runs on `http://localhost:5174`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the URL shown by Vite (usually `http://localhost:5173`). In dev, Vite proxies `/tasks` to the backend.

## Notes / trade-offs

- Persistence is intentionally simple: tasks are stored in `backend/data/tasks.json` (no DB).
- Title validation is enforced on the backend (required, max 200 chars). The frontend also trims/disables submit for empty input.
- Update endpoint only supports toggling `completed` (kept minimal per requirements).

