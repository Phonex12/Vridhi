# ProgBuild — Traditional Indian Folk-Art Digital Presence Platform for Small Businesses

A two-page interactive web application built with **React.js (JavaScript)**, **React Router**, **GSAP + ScrollTrigger**, **SVG/Canvas illustrations**, and a modular **Node.js + Express REST API** ready for future **Python FastAPI/Flask** integration.

## Structure
- `/frontend` — React + Vite + GSAP frontend (`/` Home + About + Services, `/contact` Contact Us)
- `/backend` — Modular Express REST API (`/routes`, `/controllers`, `/middleware`, `/services`, `server.js`)

## Running Locally

### 1. Start the Backend API (port 5000)
```bash
cd backend
npm install
npm start
```

### 2. Start the Frontend Dev Server (port 5173)
```bash
cd frontend
npm install
npm run dev
```

In production, build the frontend (`npm run build` inside `/frontend`) and run `npm start` inside `/backend`; Express serves `/frontend/dist` with SPA fallback so refreshing `/` or `/contact` works cleanly.

## Future Python Backend Integration
Set `PYTHON_BACKEND_URL=http://localhost:8000/api` in `backend/.env` to forward `/api/business-info` and `/api/contact` to a Python backend service without changing the frontend.
