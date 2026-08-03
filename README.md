# 🚦 TrafficFlow AI — Predictive Traffic Management System

**A role-based traffic intelligence dashboard for commuters and city administrators, built with React, TypeScript, and a companion Express/JWT API.**

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Express](https://img.shields.io/badge/Express-5.1-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Unspecified-lightgrey)](#license)

> **Live demo:** [predictivetraffic.netlify.app](https://predictivetraffic.netlify.app/) · **Repo:** [anjaliOfficialcoll/predictive_traffic](https://github.com/anjaliOfficialcoll/predictive_traffic)

![Hero image placeholder](https://via.placeholder.com/1200x400?text=TrafficFlow+AI+Dashboard)

---

## 📚 Table of Contents

- [Project Description](#-project-description)
- [Key Features](#-key-features)
- [System Architecture](#-system-architecture)
- [Tech Stack](#-tech-stack)
- [Architecture Diagram](#-architecture-diagram)
- [Folder Structure](#-folder-structure)
- [Commuter Dashboard](#-commuter-dashboard)
- [Admin Dashboard](#-admin-dashboard)
- [Workflow](#-workflow)
- [APIs](#-apis)
- [Authentication](#-authentication)
- [UI Screens](#-ui-screens)
- [Installation](#-installation)
- [Environment Variables](#-environment-variables)
- [Dependencies](#-dependencies)
- [Known Limitations](#-known-limitations--partially-implemented-areas)
- [Future Improvements](#-future-improvements)
- [Challenges Faced](#-challenges-faced)
- [Learning Outcomes](#-learning-outcomes)
- [Screenshots](#-screenshots)
- [Demo](#-demo)
- [License / Author / Acknowledgements](#-license)

---

## 📖 Project Description

**TrafficFlow AI** is a smart-city traffic dashboard concept that gives two very different users — everyday **commuters** and **city traffic administrators** — a purpose-built view of the road network.

- **Commuters** get a live congestion map, AI-style route recommendations, personalized commute insights, travel-demand forecasts, a crowdsourced incident reporter, and a conversational travel assistant.
- **Administrators** get a control-room view: system-wide analytics, an "AI engine" status panel, an IoT sensor network monitor, a live traffic-signal control center, and real-time system health monitoring.

The project is structured as a **single-page React application** (the presentation/UX layer, currently deployed to Netlify) alongside a **separate Express + JWT API** that models what a production backend for this system would expose (authentication, dashboards, traffic data, and incident reports).

**Real-world motivation:** traffic congestion is a recurring smart-city problem — commuters need faster, more predictable routes, and city operators need a consolidated view of signals, sensors, and incidents to react quickly. This project prototypes the UX and API contract for such a system end-to-end.

---

## ✨ Key Features

> Only features actually present in the source code are listed. Anything using simulated/mock values is labeled **(simulated)**.

### 🧠 AI / Analytics Features *(simulated)*
- **AI Analytics Engine panel** — displays prediction accuracy, number of "models running," data points processed, and optimizations suggested (`AIAnalyticsPanel.tsx`).
- **AI-confidence scores** attached to each traffic data point (`aiConfidence` field) and **predicted congestion level** shown alongside current congestion.
- **AI Travel Assistant chatbot** — a rule-based conversational widget (keyword matching, not a live LLM call) that answers canned questions about traffic, routes, incidents, weather, and parking, and offers follow-up suggestion chips (`AIChatbot.tsx`).
- **Travel Demand Prediction panel** — shows current vs. predicted demand by region, demand trend, peak hours, and a simple vehicle-dispatch/utilization view (`TravelDemandPanel.tsx`).

### 🚗 Traffic Monitoring & Mapping
- **Interactive traffic map** built with **Leaflet** and **OpenStreetMap** tiles — color-coded markers by congestion level (light/moderate/heavy/severe) and emoji-coded incident markers, with click-to-select popups (`TrafficMap.tsx`).
- **Traffic charts** (line/bar) for hourly congestion and prediction trends, built with **Chart.js** via `react-chartjs-2` (`TrafficChart.tsx`).
- **Traffic stats cards** — average speed, congestion trend indicators, etc. (`TrafficStats.tsx`).
- **30-second live-update simulation** — traffic speed and AI-confidence values are randomly nudged client-side on an interval to imitate real-time updates (both dashboards).

### 🛣️ Route Recommendations
- Personalized route cards showing distance, estimated time, congestion level, time/fuel savings, and an "AI optimized" flag (`RouteRecommendations.tsx`).

### 🚨 Alerts & Crowdsourced Incident Reporting
- **Traffic alert feed** with severity levels and dismiss action (`AlertPanel.tsx`).
- **Incident reporting form** — commuters can submit an incident type, description, location, hashtags, and a **photo upload with live preview** (`IncidentReportingPanel.tsx`).
- Corresponding backend endpoints support photo storage (via Multer), filtering by location/hashtag/type/timeframe, upvote/downvote, and deletion (see [APIs](#-apis)).

### 📡 IoT Sensor Network *(admin, simulated)*
- Sensor list with type (traffic light / speed camera / flow counter / weather station), online/offline/maintenance status, and live readings such as vehicle count and average speed (`IoTSensorPanel.tsx`).

### 🕹️ Live Signal / Device Control *(admin, simulated)*
- **Live Control Center** — lets an admin switch between manual/auto mode and dispatch control actions (e.g., adjusting a traffic light's cycle/green phase) against mocked control systems, with a logged control history (`LiveControlPanel.tsx`).

### 📊 Live System Monitoring *(admin, simulated)*
- Dashboard of system health, active incidents, controlled devices, average response time, data-processing rate, and network latency, refreshed on an interval (`LiveMonitoringDashboard.tsx`).

### 👥 Dashboards & Access Control
- Two distinct, role-gated dashboards (Commuter and Admin) sharing a common design language, with mobile-responsive collapsible navigation and a profile dropdown menu.
- **Protected routing** — `ProtectedRoute.tsx` blocks access to a dashboard if the logged-in user's role doesn't match what the route requires, and shows the login form when unauthenticated.

---

## 🏗️ System Architecture

The codebase is really **two independent halves that are not currently wired together**:

1. **Frontend (`src/`)** — a Vite + React + TypeScript single-page app. All data shown in the UI (traffic points, routes, alerts, sensors, control systems, demand predictions, incident reports) comes from a static in-memory file, `src/data/mockData.ts`, and from client-side `useState`/`setInterval` simulation. There is **no `fetch`/`axios` call anywhere in `src/`** — the frontend does not currently call the Express API.
2. **Backend (`server/`)** — a standalone Express 5 REST API with JWT authentication, role-based middleware, rate limiting, security headers (Helmet), request logging (Morgan), and file uploads (Multer). It also returns its own mock/in-memory data (not a real database) and is not consumed by the deployed frontend today.

**Data flow (as implemented):**

```
[Login Form] → AuthContext (mock JWT string "admin-token"/"user-token" in localStorage)
     → role check → CommuterDashboard  OR  AdminDashboard
          → reads mockTrafficData / mockRoutes / mockAlerts / mockIoTSensors / ... from mockData.ts
          → renders TrafficMap (Leaflet), TrafficChart (Chart.js), panels, AI Chatbot
          → setInterval() mutates local state every 30s to simulate live updates
```

**Backend request flow (independent, for future integration):**

```
Client → POST /api/auth/login → bcrypt password check → JWT issued
Client → GET /api/user/* or /api/admin/* (Authorization: Bearer <JWT>)
     → authenticateToken middleware verifies JWT
     → requireUser / requireAdmin middleware checks role
     → route handler returns mock JSON data
```

---

## 🧰 Tech Stack

| Technology | Purpose | Why it was chosen (as used here) | Alternatives | Why not chosen |
|---|---|---|---|---|
| **React 18 + TypeScript** | Frontend UI framework | Component-driven UI with type safety across dashboards, props, and shared traffic/auth types | Vue, Angular | The codebase is committed to React's component/hook model throughout (`useState`, `useEffect`, context) |
| **Vite** | Frontend build tool / dev server | Fast dev server + build (`vite`, `vite build`, `vite preview` in `package.json`) | Create React App, Webpack | Vite is the configured and only build tool (`vite.config.ts`) |
| **Tailwind CSS** | Styling | Utility-first classes used across every component (`className="..."`) | CSS Modules, styled-components | Tailwind is the only styling system configured (`tailwind.config.js`, `postcss.config.js`) |
| **Leaflet + OpenStreetMap** | Interactive map | Renders congestion markers and incident pins on a real map tile layer (`TrafficMap.tsx`) | Google Maps JS API, Mapbox GL | The code imports `leaflet` and `leaflet/dist/leaflet.css` and tiles from `tile.openstreetmap.org` — no Google Maps SDK is present in this repo |
| **Chart.js + react-chartjs-2** | Data visualization | Line/bar charts for hourly traffic and predictions (`TrafficChart.tsx`) | Recharts, D3 | Chart.js is the only charting library in `package.json` |
| **lucide-react** | Icon set | Icons used across every panel and nav bar | react-icons, Heroicons | Only `lucide-react` is imported throughout the components |
| **Express 5** | Backend REST API framework | Powers `server/app.cjs` and all `/api/*` routes | Fastify, Koa, NestJS | Express is the only server framework in `package.json`/`server/` |
| **jsonwebtoken (JWT)** | API authentication | Issues/verifies bearer tokens for `/api` routes (`auth.cjs`, `middleware/auth.cjs`) | Session cookies, OAuth | JWT is what's implemented; note the **frontend does not use this flow** — it uses a separate mock token in `AuthContext.tsx` |
| **bcryptjs** | Password hashing | Hashes/verifies the two demo user passwords in `middleware/auth.cjs` | argon2, native bcrypt | bcryptjs (pure JS) avoids native build dependencies |
| **express-validator** | Request validation | Validates login and incident-report payloads | Joi, Zod | express-validator integrates directly with Express middleware chains |
| **express-rate-limit** | Abuse protection | Limits all `/api/*` traffic to 100 req/15 min by default | — | Simple drop-in middleware for the scale of this API |
| **Helmet** | HTTP security headers | Applied globally in `app.cjs` | — | Standard, minimal-config Express hardening |
| **Morgan** | HTTP request logging | Dev-mode logging in `app.cjs` | — | Lightweight logging for local development |
| **Multer** | File uploads | Handles incident photo uploads to `server/uploads/incidents` (`incidents.cjs`) | Cloud storage SDKs (S3, Cloudinary) | No cloud storage SDK is present in the code — uploads are local-disk only |
| **CORS** | Cross-origin requests | Restricts the API to a configurable origin (`CORS_ORIGIN`) | — | Needed since frontend and backend run on separate ports/hosts |
| **dotenv** | Environment config | Loads `.env` values into `process.env` for the server | — | Standard Node.js convention |
| **ESLint + typescript-eslint** | Linting | Configured via `eslint.config.js` with React Hooks/Refresh plugins | — | Default Vite React+TS template tooling |

---

## 🗺️ Architecture Diagram

```mermaid
flowchart TB
    subgraph Client["Browser (Vite + React SPA)"]
        Login["LoginForm.tsx"]
        Auth["AuthContext.tsx\n(mock token in localStorage)"]
        Protected["ProtectedRoute.tsx"]
        Commuter["CommuterDashboard.tsx"]
        Admin["AdminDashboard.tsx"]
        Mock["mockData.ts\n(static in-memory data)"]
        Map["TrafficMap.tsx\n(Leaflet + OpenStreetMap)"]
        Chart["TrafficChart.tsx\n(Chart.js)"]
        Bot["AIChatbot.tsx\n(rule-based)"]
    end

    subgraph Server["Express API (server/)"]
        AppJS["app.cjs\n(Helmet, CORS, Rate Limit)"]
        AuthR["routes/auth.cjs\n(JWT + bcrypt)"]
        UserR["routes/user.cjs"]
        AdminR["routes/admin.cjs"]
        TrafficR["routes/traffic.cjs"]
        IncidentR["routes/incidents.cjs\n(Multer uploads)"]
        Mid["middleware/auth.cjs\n(mock user array)"]
    end

    Login --> Auth --> Protected
    Protected -->|role: admin| Admin
    Protected -->|role: user| Commuter
    Commuter --> Mock
    Admin --> Mock
    Commuter --> Map
    Admin --> Map
    Admin --> Chart
    Commuter --> Bot

    AppJS --> AuthR
    AppJS --> UserR
    AppJS --> AdminR
    AppJS --> TrafficR
    AppJS --> IncidentR
    AuthR --> Mid
    UserR --> Mid
    AdminR --> Mid
    TrafficR --> Mid
    IncidentR --> Mid

    Client -.->|"not currently connected\n(no fetch/axios calls in src/)"| Server
```

---

## 📁 Folder Structure

```
predictive_traffic/
├── index.html                # Vite HTML entry point, sets page title "TrafficFlow AI"
├── package.json               # Scripts + dependencies for both frontend and backend
├── vite.config.ts             # Vite + React plugin config
├── tailwind.config.js         # Tailwind content paths
├── eslint.config.js           # ESLint (TS + React Hooks/Refresh) config
├── tsconfig*.json              # TypeScript project configs
│
├── src/                        # Frontend application
│   ├── main.tsx                 # React root render
│   ├── App.tsx                  # Role-based routing between Admin/Commuter dashboards
│   ├── index.css                # Tailwind base styles
│   ├── contexts/
│   │   └── AuthContext.tsx       # Mock authentication state (localStorage token)
│   ├── components/
│   │   ├── LoginForm.tsx           # Login screen with "demo account" quick-fill buttons
│   │   ├── ProtectedRoute.tsx      # Role-gated route wrapper
│   │   ├── AdminDashboard.tsx      # Admin shell: nav + tab switching
│   │   ├── CommuterDashboard.tsx   # Commuter shell: nav + tab switching
│   │   ├── UserDashboard.tsx       # ⚠️ Alternate commuter shell — not imported/used anywhere
│   │   ├── TrafficMap.tsx          # Leaflet map with congestion + incident markers
│   │   ├── TrafficChart.tsx        # Chart.js line/bar charts
│   │   ├── TrafficStats.tsx        # Summary stat cards
│   │   ├── RouteRecommendations.tsx# Route cards
│   │   ├── AlertPanel.tsx          # Traffic alert feed
│   │   ├── IncidentReportingPanel.tsx # Incident submission form w/ photo preview
│   │   ├── AIAnalyticsPanel.tsx    # AI engine stats (admin)
│   │   ├── AIChatbot.tsx           # Rule-based travel assistant widget
│   │   ├── IoTSensorPanel.tsx      # IoT sensor status list (admin)
│   │   ├── LiveControlPanel.tsx    # Signal/device control center (admin)
│   │   ├── LiveMonitoringDashboard.tsx # Live system health metrics (admin)
│   │   ├── TravelDemandPanel.tsx   # Demand forecasting + dispatch view (commuter)
│   │   └── CommuterExperience.tsx  # Personalized commute recommendations widget
│   ├── data/
│   │   └── mockData.ts            # All static/simulated data consumed by the UI
│   └── types/
│       ├── auth.ts                # User/AuthState/LoginCredentials types
│       └── traffic.ts             # All traffic/AI/IoT/incident/chat type definitions
│
└── server/                     # Backend REST API (independent of src/)
    ├── app.cjs                    # Express app setup, security middleware, route mounting
    ├── middleware/
    │   ├── auth.cjs                 # JWT verification, role guards, mock user store
    │   └── errorHandler.cjs         # Centralized error handler
    └── routes/
        ├── auth.cjs                # /api/auth — login, validate, logout, profile
        ├── user.cjs                 # /api/user — commuter dashboard data
        ├── admin.cjs                # /api/admin — admin dashboard, AI/IoT/control endpoints
        ├── traffic.cjs              # /api/traffic — realtime data, predictions, route optimization
        └── incidents.cjs            # /api/incidents — CRUD + photo upload + voting for reports
```

---

## 👤 Commuter Dashboard

`CommuterDashboard.tsx` renders a tabbed layout (`dashboard`, `map`, `alerts`, `routes`, `demand`, `report`) with a collapsible mobile nav and a profile dropdown (Settings / Notifications / Help / Sign out entries are present as menu items).

| Tab | What it shows | Component(s) |
|---|---|---|
| **Dashboard** | Overview combining commute insights, quick stats, and the personalized recommendation feed | `CommuterExperience.tsx` |
| **Map** | Live traffic map with congestion-colored markers and incident pins; clicking a marker selects that location | `TrafficMap.tsx` |
| **Alerts** | List of active traffic alerts (accident, construction, congestion, weather) with severity badges and a dismiss action | `AlertPanel.tsx` |
| **Routes** | Personalized route recommendation cards (time/fuel savings, AI-optimized flag) | `RouteRecommendations.tsx` |
| **Demand** | Travel demand predictions by region, trend direction, peak hours, and vehicle dispatch/utilization stats | `TravelDemandPanel.tsx` |
| **Report** | Form to report a new incident: type dropdown, description, location, hashtags, and a photo upload with live image preview | `IncidentReportingPanel.tsx` |

A floating **AI Travel Assistant** chat bubble (`AIChatbot.tsx`) is available from every tab — it answers canned queries about current traffic, fastest routes, incidents, and best departure times, and offers clickable follow-up suggestions.

Real-time feel is simulated: traffic speed and AI-confidence values drift randomly every 30 seconds via `setInterval`.

---

## 🛡️ Admin Dashboard

`AdminDashboard.tsx` renders six tabs: **Dashboard, Analytics, AI Engine, IoT Network, Live Control, Monitoring** — each backed by its own panel component and mock dataset.

| Tab | What an admin can see/do | Component |
|---|---|---|
| **Dashboard** | At-a-glance cards for AI prediction accuracy & models running, IoT sensors online, and system health/optimizations, plus a 24-hour traffic chart, the live map, route recommendations, and the alert feed | Composed of `TrafficStats`, `TrafficChart`, `TrafficMap`, `RouteRecommendations`, `AlertPanel` |
| **Analytics** | Current-vs-predicted traffic line chart, congestion-by-hour bar chart, and summary stats | `TrafficChart.tsx`, `TrafficStats.tsx` |
| **AI Engine** | Prediction accuracy, number of models running, data points processed, optimizations suggested, and a real-time-processing indicator | `AIAnalyticsPanel.tsx` |
| **IoT Network** | Per-sensor cards: type (traffic light / speed camera / flow counter / weather station), online/offline/maintenance status, last update time, and live readings (vehicle count, avg. speed, temperature, visibility where applicable) | `IoTSensorPanel.tsx` |
| **Live Control** | Toggle manual/auto control mode and dispatch control actions against traffic lights, variable message signs, ramp meters, or lane controls, with a logged control-action history including simulated flow/congestion impact | `LiveControlPanel.tsx` |
| **Monitoring** | Live system health, active incident count, number of controlled devices, average response time, data-processing rate, network latency, and operator-action count | `LiveMonitoringDashboard.tsx` |

The admin also has access to the shared floating AI chatbot. As with the commuter dashboard, all figures are produced from `mockData.ts` and periodic client-side randomization — there is no backing database or real IoT connection.

Backend-side (not yet wired to this UI), `server/routes/admin.cjs` additionally exposes endpoints for AI model retraining, AI config updates, per-sensor calibration/settings updates, alert status changes, and a basic system-user list — see [APIs](#-apis).

---

## 🔄 Workflow

Since this repository does **not** contain a YOLO/OpenCV/computer-vision pipeline, cloud ingestion service, or a live sensor feed, the "workflow" here describes what actually happens in the code:

1. **User visits the app** → `ProtectedRoute` checks `AuthContext`; if not authenticated, `LoginForm` is shown.
2. **Login** → the user enters credentials (or taps a "Demo Account" button to auto-fill `admin@trafficflow.ai` / `admin123` or `user@example.com` / `user123`). `AuthContext.login()` simulates a network delay, matches the credentials against two hardcoded pairs, and stores a mock token string (`admin-token` or `user-token`) in `localStorage`.
3. **Routing by role** → `App.tsx` reads `user.role` and renders `AdminDashboard` or `CommuterDashboard` inside `ProtectedRoute`.
4. **Data loading** → each dashboard initializes React state directly from `mockData.ts` (traffic points, routes, alerts, IoT sensors, control systems, demand predictions, incident reports, personalized recommendations).
5. **Simulated live updates** → a `setInterval` (every 30 seconds) mutates `speed` and `aiConfidence` on the traffic data with small random deltas, and `timestamp` is refreshed, to imitate a live feed.
6. **User interaction** → selecting a map marker, dismissing an alert, submitting an incident report, or sending a control action updates local component state only (no persistence, no network call back to `server/`).
7. **Chatbot** → typing a message into `AIChatbot` runs the input through a keyword-matching function (`getBotResponse`) that returns a canned response and follow-up suggestions based on words like "traffic," "route," "accident," "weather," "parking," etc.

---

## 🤖 AI/ML Pipeline

**There is no trained model, dataset, training script, or inference pipeline in this repository.** All "AI" behavior is one of:

- **Static/simulated numeric fields** in `mockData.ts` (e.g., `aiConfidence`, `predictionAccuracy`, `modelsRunning`, `dataPointsProcessed`) that are rendered as-is or nudged with `Math.random()`.
- **Rule-based response logic** in `AIChatbot.tsx` — plain `if`/`includes()` string matching against the user's typed message, no external model call.
- **Randomly generated chart data** in `server/routes/admin.cjs` and `server/routes/traffic.cjs` (`Math.random()` used to fabricate hourly congestion/prediction values for `/api/admin/analytics` and `/api/traffic/predictions`).

If AI/ML capability is intended for this project, it is a **planned feature, not yet implemented** in this codebase.

---

## 🔌 APIs

Base path for all endpoints below: the Express server (default `http://localhost:3001`). All routes except `/health`, `/api/auth/login`, and `/api/auth/logout`* require a `Authorization: Bearer <JWT>` header.

> **Note:** These endpoints exist in `server/` but are **not currently called by the deployed frontend** (no `fetch`/`axios` usage found in `src/`). They document the intended API surface.

<details>
<summary><strong>Health</strong></summary>

| Method | Endpoint | Purpose | Auth |
|---|---|---|---|
| GET | `/health` | Returns server status, timestamp, uptime | None |

</details>

<details>
<summary><strong>Auth — <code>/api/auth</code></strong></summary>

| Method | Endpoint | Purpose | Body / Params | Auth |
|---|---|---|---|---|
| POST | `/api/auth/login` | Validates email/password, issues a JWT | `email`, `password` (min 6 chars) | None |
| GET | `/api/auth/validate` | Confirms the current token is valid | — | Bearer token |
| POST | `/api/auth/logout` | Client-side logout confirmation | — | Bearer token |
| GET | `/api/auth/profile` | Returns the authenticated user's profile | — | Bearer token |

Demo credentials hardcoded server-side: `admin@trafficflow.ai` / `admin123` (admin), `user@example.com` / `user123` (user).

</details>

<details>
<summary><strong>User (Commuter) — <code>/api/user</code></strong> · requires user or admin role</summary>

| Method | Endpoint | Purpose | Response data |
|---|---|---|---|
| GET | `/api/user/dashboard` | Commuter dashboard bundle | traffic data, routes, alerts, current user |
| GET | `/api/user/traffic/live` | Live traffic points | array of traffic data |
| GET | `/api/user/routes/recommendations` | Personalized routes | array of routes |
| GET | `/api/user/alerts` | Active alerts for the user | array of alerts |
| GET | `/api/user/demand/predictions` | Travel demand forecast | array of demand predictions |
| GET | `/api/user/profile/commuter` | Commuter profile & preferences | profile object |
| PUT | `/api/user/profile/preferences` | Update commuter preferences | `{ preferences }` in body |

</details>

<details>
<summary><strong>Admin — <code>/api/admin</code></strong> · requires admin role</summary>

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/admin/dashboard` | Admin overview bundle (system stats, AI analytics, IoT sensors, control systems) |
| GET | `/api/admin/analytics` | Hourly traffic-flow data + system performance metrics |
| GET | `/api/admin/ai/status` | AI analytics snapshot |
| POST | `/api/admin/ai/retrain` | Simulates triggering an AI model retraining job |
| PUT | `/api/admin/ai/config` | Updates AI engine configuration (echoes body back) |
| GET | `/api/admin/iot/sensors` | List of IoT sensors and their status |
| PUT | `/api/admin/iot/sensor/:sensorId` | Updates settings for a sensor |
| POST | `/api/admin/iot/sensor/:sensorId/calibrate` | Simulates sensor calibration |
| GET | `/api/admin/control/systems` | List of live control systems (signals, VMS, ramp meters, lane control) |
| POST | `/api/admin/control/system/:systemId/action` | Executes a control action on a system |
| GET | `/api/admin/monitoring/live` | Live system health/monitoring snapshot |
| GET | `/api/admin/alerts/all` | All system alerts (admin view) |
| PUT | `/api/admin/alerts/:alertId/status` | Updates an alert's status |
| GET | `/api/admin/users` | Basic list of system users |

</details>

<details>
<summary><strong>Traffic — <code>/api/traffic</code></strong> · requires user or admin role</summary>

| Method | Endpoint | Purpose | Notes |
|---|---|---|---|
| GET | `/api/traffic/realtime` | Real-time traffic snapshot | — |
| GET | `/api/traffic/predictions` | Hourly congestion prediction | Query: `timeframe` (default `24h`); values are randomly generated |
| POST | `/api/traffic/routes/optimize` | Returns optimized route options | Body: `origin`, `destination`, `preferences`; requires `origin` & `destination` |
| POST | `/api/traffic/incidents/report` | Lightweight incident report (no photo) | Body: `location`, `type`, `description`, optional `severity` |

</details>

<details>
<summary><strong>Incidents — <code>/api/incidents</code></strong> · requires user or admin role</summary>

| Method | Endpoint | Purpose | Notes |
|---|---|---|---|
| POST | `/api/incidents/report` | Submit a full incident report with an optional photo | `multipart/form-data`; field `photo` (image only, ≤5MB); validates `type`, `description` (10–500 chars), `location` (5–200 chars), optional `hashtags`, `coordinates` |
| GET | `/api/incidents/reports` | List/filter incident reports | Query: `location`, `hashtag`, `type`, `status` (default `active`), `limit`, `offset`, `timeframe` (default `24h`); paginated |
| GET | `/api/incidents/reports/:id` | Fetch a single report | — |
| PUT | `/api/incidents/reports/:id/vote` | Upvote/downvote a report | Body: `vote` = `up` or `down` |
| DELETE | `/api/incidents/reports/:id` | Delete a report | Only the report owner or an admin can delete |
| GET | `/api/incidents/hashtags` | Most-used hashtags | Query: `limit` (default 20) |

Uploaded photos are stored on local disk at `server/uploads/incidents/` and served statically at `/uploads/...`.

</details>

---

## 🗄️ Database

**No database is connected.** Both the frontend and the backend use **in-memory / static mock data**:

- Frontend: a single `src/data/mockData.ts` file exporting typed arrays/objects consumed directly by React state.
- Backend: hardcoded arrays/objects inside each route file (e.g., the `users` array in `middleware/auth.cjs`, the `incidentReports` array in `routes/incidents.cjs`). Data created via POST requests (e.g., a new incident report) is pushed into these in-memory arrays and is **lost on server restart** — there is no persistence layer, schema, or ORM in the repository.

---

## 🔐 Authentication

Two **separate, non-interoperable** authentication implementations exist:

1. **Frontend (`AuthContext.tsx`)** — a mock flow. `login()` waits 1 second, checks the email/password against two hardcoded pairs, and stores the string `"admin-token"` or `"user-token"` in `localStorage` under the key `auth-token`. There is no real JWT decoding on the client — `decodeToken()` just looks the string up in a small map of fake users.
2. **Backend (`server/routes/auth.cjs` + `middleware/auth.cjs`)** — a real JWT flow: passwords are bcrypt-hashed, `POST /api/auth/login` issues a signed JWT (`process.env.JWT_SECRET`, configurable expiry), and `authenticateToken` middleware verifies the `Authorization: Bearer <token>` header on protected routes. `requireAdmin` / `requireUser` middleware enforce role-based access.

**These two systems are not connected** — the deployed frontend does not call the backend's `/api/auth/login`, so the backend's JWT logic is effectively unused by the live app today.

---

## 🖥️ UI Screens

| Screen | Where it lives |
|---|---|
| Login (with demo-account quick fill) | `LoginForm.tsx` |
| Access Denied (wrong role) | `ProtectedRoute.tsx` |
| Commuter — Dashboard / Map / Alerts / Routes / Demand / Report | `CommuterDashboard.tsx` |
| Admin — Dashboard / Analytics / AI Engine / IoT Network / Live Control / Monitoring | `AdminDashboard.tsx` |
| Floating AI Travel Assistant (chat) | `AIChatbot.tsx` |

![Screenshot placeholder — Login screen](https://via.placeholder.com/800x450?text=Login+Screen)
![Screenshot placeholder — Commuter dashboard](https://via.placeholder.com/800x450?text=Commuter+Dashboard)
![Screenshot placeholder — Admin dashboard](https://via.placeholder.com/800x450?text=Admin+Dashboard)

---

## ⚙️ Installation

The frontend and backend are independent apps in the same repo and are run separately.

### 1. Clone the repository
```bash
git clone https://github.com/anjaliOfficialcoll/predictive_traffic.git
cd predictive_traffic
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the frontend (Vite dev server)
```bash
npm run dev
```
This starts the React app (default Vite port `5173`).

### 4. Run the backend API (optional — not currently called by the frontend)
```bash
# create a .env file first — see Environment Variables below
npm run server
# or, with auto-restart on change:
npm run server:dev
```
This starts the Express API on `PORT` (default `3001`).

### 5. Build for production
```bash
npm run build
npm run preview   # preview the production build locally
```

> There is no dataset, database, or ML model setup step, since none is present in this repository.

---

## 🔑 Environment Variables

No `.env` file is committed to the repository, but the backend reads the following variables (found via `process.env.*` in `server/`):

| Variable | Used in | Purpose | Default if unset |
|---|---|---|---|
| `PORT` | `app.cjs` | Port the Express server listens on | `3001` |
| `NODE_ENV` | `app.cjs`, `errorHandler.cjs` | Enables dev logging (`morgan`) and stack traces in error responses when `development` | — |
| `CORS_ORIGIN` | `app.cjs` | Allowed origin for CORS requests | `http://localhost:5173` |
| `RATE_LIMIT_WINDOW_MS` | `app.cjs` | Rate-limit window in milliseconds | `900000` (15 min) |
| `RATE_LIMIT_MAX_REQUESTS` | `app.cjs` | Max requests per IP per window | `100` |
| `JWT_SECRET` | `middleware/auth.cjs`, `routes/auth.cjs` | Secret used to sign/verify JWTs | **required — no default; must be set** |
| `JWT_EXPIRES_IN` | `routes/auth.cjs` | JWT expiry duration | `24h` |

---

## 📦 Dependencies

**Frontend runtime:** `react`, `react-dom`, `leaflet` + `@types/leaflet` (map), `chart.js` + `react-chartjs-2` (charts), `lucide-react` (icons).

**Backend runtime:** `express`, `cors`, `helmet`, `morgan`, `express-rate-limit`, `express-validator`, `jsonwebtoken`, `bcryptjs`, `multer`, `dotenv`.

**Build/dev tooling:** `vite`, `@vitejs/plugin-react`, `typescript`, `typescript-eslint`, `eslint` + `eslint-plugin-react-hooks` + `eslint-plugin-react-refresh`, `tailwindcss`, `postcss`, `autoprefixer`.

---

## ⚠️ Known Limitations / Partially Implemented Areas

To keep this README strictly accurate to the code, these are called out explicitly:

- **Frontend and backend are not integrated.** The React app never calls the Express API; both sides independently simulate the same kind of data.
- **No real database.** All data is static (`mockData.ts`) or held in in-memory arrays on the server that reset on restart.
- **No AI/ML model, dataset, or training code.** "AI" fields are simulated numbers or rule-based chatbot logic, not model inference.
- **No cloud integration** (no cloud SDKs, storage buckets, or deployment-as-code found in the repo) — the live demo is a static Netlify deployment of the Vite build.
- **No Google Maps** — the map is Leaflet + OpenStreetMap.
- **`UserDashboard.tsx` is dead code** — it exists in `src/components/` but is not imported or rendered anywhere in the app.
- **Authentication is demo-only** on both sides (hardcoded credential pairs); not suitable for production as-is.
- **Incident photo storage is local-disk only** via Multer — not cloud object storage.

---

## 🚀 Future Improvements

*(Suggestions based on the current implementation — not implemented today.)*

- Connect the frontend to the existing Express API (replace `mockData.ts` reads with `fetch`/`axios` calls) and unify the two authentication systems into one real JWT flow.
- Replace in-memory arrays with a persistent database (e.g., PostgreSQL/MongoDB) for users, incident reports, and traffic history.
- Replace simulated AI fields and the rule-based chatbot with an actual prediction model and/or an LLM-backed assistant.
- Add real IoT ingestion (MQTT/WebSocket) instead of static sensor mock data.
- Move incident photo storage to cloud object storage (e.g., S3) and add CDN delivery.
- Add automated tests (none currently exist in the repository) and CI.
- Add role-based user management (create/update/delete users) beyond the current read-only admin user list.

---

## 🧩 Challenges Faced

*(Reasonable challenges inferred from the current implementation.)*

- Designing two distinct but visually consistent dashboards (commuter vs. admin) that share components (`TrafficMap`, `TrafficChart`, `AlertPanel`) while showing very different data and permissions.
- Building a responsive, scrollable tab navigation that works on both desktop and mobile without a routing library (state-driven tab switching instead of URL-based routes).
- Structuring realistic-looking mock data (coordinates, congestion levels, IoT sensor readings, control actions) consistently across both the frontend mock file and the backend route mocks.
- Implementing secure-by-default API scaffolding (Helmet, rate limiting, JWT, bcrypt, input validation) even before a real database or frontend integration existed.

---

## 🎓 Learning Outcomes

This project demonstrates:

- **Frontend engineering:** component composition, React Context for auth state, controlled forms, file-input preview handling, and interactive mapping with Leaflet.
- **TypeScript in practice:** shared domain types (`traffic.ts`, `auth.ts`) used consistently across components, mock data, and props.
- **Backend engineering fundamentals:** Express routing, middleware chaining, JWT-based auth, bcrypt password hashing, request validation, rate limiting, and centralized error handling.
- **API design:** structuring a REST surface (`/api/auth`, `/api/user`, `/api/admin`, `/api/traffic`, `/api/incidents`) around roles and resources, including file uploads with Multer.
- **Product/UX thinking for smart-city software:** separating commuter-facing and operator-facing views of the same underlying traffic domain.

---

## 🖼️ Screenshots

<!-- Add real screenshots here -->
| Login | Commuter Dashboard | Admin Dashboard |
|---|---|---|
| _placeholder_ | _placeholder_ | _placeholder_ |

---

## 🎬 Demo

- **Live Demo:** [predictivetraffic.netlify.app](https://predictivetraffic.netlify.app/)
- **Video Demo:** _placeholder — add a link here_
- **Presentation:** _placeholder — add a link here_

---

## 📄 License

No `LICENSE` file is currently present in the repository. Add one (e.g., MIT) to clarify reuse terms.

## 👩‍💻 Author

**Anjali Kumari** — [github.com/anjaliOfficialcoll](https://github.com/anjaliOfficialcoll)

## 🙏 Acknowledgements

- [OpenStreetMap](https://www.openstreetmap.org/) & [Leaflet](https://leafletjs.com/) for mapping
- [Chart.js](https://www.chartjs.org/) for data visualization
- [Lucide](https://lucide.dev/) for icons
- [Pexels](https://www.pexels.com/) for demo avatar imagery used in mock data
