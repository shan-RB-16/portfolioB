# Darshan RB — Full-Stack Portfolio (v2)

A split-screen developer portfolio (styled after brittanychiang.com) built
with the MERN stack:

- **client/** — React + Vite frontend: sticky sidebar (name, nav, socials) +
  scrolling content column (About, tabbed Experience, Projects, Writing)
- **server/** — Express + MongoDB API serving Experience, Projects, and
  Writing data

This is a separate project from the first portfolio — different ports
(client on `5174`, API on `5001`) so you can run both side by side if you
want to compare.

## Quick start

Needs Node.js 18+ and a MongoDB instance (local or a free
[MongoDB Atlas](https://www.mongodb.com/atlas) cluster).

### 1. Backend

```bash
cd server
npm install
cp .env.example .env      # edit MONGO_URI if you're using Atlas
npm run seed                # loads starter experience/projects/writing
npm run dev                  # starts the API on http://localhost:5001
```

### 2. Frontend

In a second terminal:

```bash
cd client
npm install
npm run dev                  # starts the site on http://localhost:5174
```

Open http://localhost:5174 — like the first project, it works with sample
data before the backend is running, and switches to live MongoDB data once
the API responds.

## What to customize first

1. **`client/src/components/Sidebar.jsx`** — your role, tagline, email,
   and real social links.
2. **`server/seed.js`** — replace the placeholder experience, projects, and
   writing entries with your real history, then re-run `npm run seed`.
3. **`client/src/components/About.jsx`** — your real bio and stack list.
4. **`client/index.html`** — meta description/title if needed.

## How the data flows

- `GET /api/experience`, `/api/projects`, `/api/posts` feed the Experience,
  Projects, and Writing sections respectively — all three are Mongoose
  models backed by MongoDB.
- Each section fetches on mount and falls back to local sample data
  (`client/src/data/fallback.js`) if the API isn't reachable, so the site
  never breaks if you forget to start the backend.
- `POST` versions of the same three routes exist server-side, so you (or an
  admin script) can add entries without touching `seed.js` directly.

## Deploying

- **Client:** `npm run build` inside `client/`, deploy `client/dist` to
  Vercel/Netlify.
- **Server:** deploy `server/` to Render/Railway, set `MONGO_URI` (Atlas
  connection string) and `CLIENT_URL` (deployed frontend URL) as env vars.
- Point the client's `/api/...` fetches at your deployed API URL, or keep
  them relative and serve both from the same domain via a reverse proxy.

## Stack

React · Vite · Express · Node.js · MongoDB · Mongoose
