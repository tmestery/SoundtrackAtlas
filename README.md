# AL_6 - The Soundtrack Atlas

## Team Members

- Tyler Mestery
- Nick Gates

## Project Description

The Soundtrack Atlas is a full-stack music exploration web app for browsing artists and genres by era, searching catalog content, and saving user favorites. The app is built with a React frontend, Node/Express backend, and MongoDB.

## Tech Stack

- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- Database: MongoDB + Mongoose

## Setup Instructions

### 1) MongoDB

The backend needs MongoDB running.

**Local Mongo (default)**

- Install/start MongoDB so it listens on `127.0.0.1:27017`
- Typical connection string:

`mongodb://127.0.0.1:27017/soundtrack_atlas`

**MongoDB Atlas**

- Paste your Atlas connection string into `MONGO_URI` instead

### 2) Environment variables

Backend reads **`backend/.env`** (recommended place for your file).

Minimal example:

```
PORT=5051
MONGO_URI=mongodb://127.0.0.1:27017/soundtrack_atlas
JWT_SECRET=replace-this
CLIENT_ORIGIN=http://localhost:5173
```

Frontend reads **`frontend/.env` or `frontend/.env.local`** (Vite convention).

Minimal example:

```
VITE_API_URL=http://localhost:5051/api
```

Optional navbar shortcut (real Mongo `_id` from your Artists collection):

```
VITE_SAMPLE_ARTIST_ID=yourArtistObjectIdHere
```

Note: **`PORT` and `VITE_API_URL` must use the same port**.

### 3) Install dependencies

From the project root:

- `npm install --prefix frontend`
- `npm install --prefix backend`

### 4) Run servers

Terminal 1 (backend):

- `npm run dev --prefix backend`

Terminal 2 (frontend):

- `npm run dev --prefix frontend`

Open `http://localhost:5173` (frontend).

Optional quick backend check:

- `curl http://localhost:<PORT>/api/health` should return `{ "status": "ok" }`