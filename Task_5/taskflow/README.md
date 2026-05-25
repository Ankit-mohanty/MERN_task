# TaskFlow — MERN Stack Task Management System
### Task 5: API Integration & Front-End Interaction

Full-stack application: **React + Vite** frontend communicating with an **Express + MongoDB** REST API.

---

## Quick Start (3 terminal commands)

### 1 — Install & run the server
```bash
cd server
npm install
cp .env.example .env          # edit MONGO_URI if needed
npm run dev
# → http://localhost:5000
```

### 2 — Install & run the client
```bash
cd client
npm install
npm run dev
# → http://localhost:5173
```

### 3 — Open the app
```
http://localhost:5173
```

---

## MongoDB Setup

### Option A — Local MongoDB
1. Install MongoDB Community: https://www.mongodb.com/try/download/community
2. Start it: `mongod` (or via the MongoDB Compass GUI)
3. Leave `MONGO_URI=mongodb://localhost:27017/taskflow` in your `.env`

### Option B — MongoDB Atlas (Free Cloud)
1. Create account at https://cloud.mongodb.com
2. Create a free M0 cluster
3. Add a database user and whitelist your IP (`0.0.0.0/0` for dev)
4. Copy the connection string into `.env`:
   ```
   MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/taskflow
   ```

---

## Environment Variables

**`server/.env`** (copy from `.env.example`):
```env
MONGO_URI=mongodb://localhost:27017/taskflow
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
NODE_ENV=development
```

---

## API Reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint           | Body / Query                        | Description                   |
|--------|--------------------|-------------------------------------|-------------------------------|
| GET    | `/tasks`           | `?status=todo&priority=high&search=fix&sort=-createdAt` | List all tasks with filters |
| GET    | `/tasks/stats`     | —                                   | Count by status & priority    |
| GET    | `/tasks/:id`       | —                                   | Single task                   |
| POST   | `/tasks`           | `{ title, description, status, priority, dueDate, tags }` | Create task |
| PUT    | `/tasks/:id`       | Same fields, all optional           | Update task                   |
| DELETE | `/tasks/:id`       | —                                   | Delete task                   |
| GET    | `/health`          | —                                   | Health check                  |

### Example — Create a task (curl)
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Build REST API",
    "description": "Express + MongoDB CRUD",
    "status": "in-progress",
    "priority": "high",
    "tags": ["backend", "express"]
  }'
```

### Example — Fetch all high-priority tasks
```bash
curl "http://localhost:5000/api/tasks?priority=high&sort=-createdAt"
```

---

## Folder Structure

```
taskflow/
├── server/
│   ├── config/
│   │   └── db.js                  # Mongoose connection
│   ├── controllers/
│   │   └── taskController.js      # Thin — calls service, sends response
│   ├── middleware/
│   │   ├── errorHandler.js        # Global 4-arg error handler
│   │   ├── notFound.js            # 404 for unmatched routes
│   │   └── validateRequest.js     # Joi schema validation factory
│   ├── models/
│   │   └── Task.js                # Mongoose schema + virtuals + indexes
│   ├── routes/
│   │   └── taskRoutes.js          # Express Router with middleware chain
│   ├── services/
│   │   └── taskService.js         # All DB queries — called by controller
│   ├── utils/
│   │   └── apiResponse.js         # sendSuccess / sendError helpers
│   ├── validations/
│   │   └── taskValidation.js      # Joi schemas for create & update
│   ├── app.js                     # Express app setup (middleware + routes)
│   ├── server.js                  # Entry — connects DB, starts server
│   ├── .env.example
│   └── package.json
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx / .module.css
│   │   │   ├── Footer.jsx / .module.css
│   │   │   ├── TaskCard.jsx / .module.css
│   │   │   ├── TaskForm.jsx / .module.css   ← reused in Create & Edit
│   │   │   ├── Modal.jsx / .module.css      ← delete confirmation
│   │   │   ├── StatCard.jsx / .module.css
│   │   │   ├── LoadingSpinner.jsx / .module.css
│   │   │   ├── EmptyState.jsx / .module.css
│   │   │   └── ErrorBanner.jsx / .module.css
│   │   ├── context/
│   │   │   └── TaskContext.jsx              ← stats + refresh across pages
│   │   ├── hooks/
│   │   │   ├── useTasks.js                  ← CRUD state + API calls
│   │   │   └── useDebounce.js
│   │   ├── pages/
│   │   │   ├── Home.jsx / .module.css
│   │   │   ├── Dashboard.jsx / .module.css
│   │   │   ├── CreateTask.jsx
│   │   │   ├── EditTask.jsx
│   │   │   ├── FormPage.module.css          ← shared by Create & Edit
│   │   │   ├── About.jsx / .module.css
│   │   │   └── NotFound.jsx / .module.css
│   │   ├── routes/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── services/
│   │   │   ├── api.js                       ← Axios instance + interceptors
│   │   │   └── taskService.js               ← all API calls
│   │   ├── styles/
│   │   │   └── global.css                   ← CSS variables + resets
│   │   ├── utils/
│   │   │   └── helpers.js                   ← STATUS_CONFIG, formatDate, etc.
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## Architecture Overview

### Server — MVC pattern
```
Request → Router → validateRequest (Joi) → Controller → Service → Mongoose → MongoDB
                                                      ↓
                                              errorHandler (global)
```

### Client — Layered data flow
```
Page/Component → custom hook (useTasks) → taskService (Axios) → /api proxy → Express
                                    ↑
                           TaskContext (stats)
```

### Key Design Decisions
- **Service layer on both sides**: server services contain all DB logic; client services contain all HTTP logic. Neither bleeds into components.
- **Vite proxy** (`/api → localhost:5000`) eliminates CORS setup during development.
- **Joi validation middleware** is a factory function — pass any Joi schema, get an Express middleware back.
- **Lean queries** (`lean({ virtuals: true })`) are used for read operations — plain JS objects instead of full Mongoose documents = faster serialisation.
- **Debounced search** — the Dashboard search input debounces at 350ms before triggering a re-fetch.

---

## Create ZIP File

### macOS / Linux
```bash
cd ..   # go one level above the taskflow/ folder
zip -r taskflow.zip taskflow/ \
  --exclude "*/node_modules/*" \
  --exclude "*/.git/*" \
  --exclude "*/dist/*"
```

### Windows (PowerShell)
```powershell
Compress-Archive -Path .\taskflow -DestinationPath taskflow.zip
# Manually delete node_modules from the archive if needed
```
