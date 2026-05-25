# TaskFlow Pro — Advanced Task Management & Notification System

A production-grade full-stack MERN application featuring advanced server-side functionality including middleware pipelines, Redis caching, BullMQ job queues, background scheduling, and a modern React dashboard.

---

## Tech Stack

**Backend:** Node.js · Express.js · MongoDB (Mongoose) · Redis · BullMQ · Winston · node-cron · Zod · Helmet · JWT

**Frontend:** React 18 · Vite · TailwindCSS · TanStack Query · React Hook Form · Zod · Recharts · React Router DOM v6

---

## Project Structure

```
advanced-task-platform/
├── server/
│   ├── config/          # DB, Redis, Logger config
│   ├── controllers/     # Request handlers
│   ├── middleware/      # Auth, validation, error, logging, security
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routers
│   ├── services/        # Business logic layer
│   ├── validations/     # Zod schemas
│   ├── utils/           # Helpers (asyncHandler, JWT, pagination, response)
│   ├── cache/           # Redis cache service & middleware
│   ├── queues/          # BullMQ queue setup
│   ├── jobs/            # Job processor functions
│   ├── workers/         # BullMQ workers
│   ├── schedulers/      # node-cron scheduled jobs
│   ├── constants/       # App-wide enums & keys
│   ├── logs/            # Winston rotating log files (auto-created)
│   ├── app.js           # Express app setup
│   └── server.js        # Entry point
│
├── client/
│   └── src/
│       ├── api/         # Axios client & API functions
│       ├── components/  # Reusable UI, layout, task, dashboard components
│       ├── context/     # Auth & Theme context
│       ├── hooks/       # TanStack Query hooks
│       ├── layouts/     # MainLayout
│       ├── pages/       # All page components
│       ├── routes/      # ProtectedRoute
│       ├── validations/ # Zod schemas
│       ├── styles/      # Tailwind globals
│       ├── App.jsx
│       └── main.jsx
│
└── package.json         # Root scripts
```

---

## Prerequisites

- Node.js >= 18
- MongoDB running locally
- Redis running locally

---

## MongoDB Setup

### macOS (Homebrew)
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Ubuntu / Debian
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongod
sudo systemctl enable mongod
```

### Windows
Download MongoDB Community Server from https://www.mongodb.com/try/download/community and run the installer. MongoDB runs as a Windows service automatically.

### Verify
```bash
mongosh
# Should open MongoDB shell — type 'exit' to quit
```

---

## Redis Setup

### macOS (Homebrew)
```bash
brew install redis
brew services start redis
```

### Ubuntu / Debian
```bash
sudo apt-get install redis-server
sudo systemctl start redis-server
sudo systemctl enable redis-server
```

### Windows
Use the Windows Subsystem for Linux (WSL2) and install Redis there, or download the Windows Redis port from https://github.com/microsoftarchive/redis/releases

### Verify
```bash
redis-cli ping
# Should return: PONG
```

---

## Installation & Setup

### 1. Clone / Extract the project
```bash
cd advanced-task-platform
```

### 2. Install all dependencies
```bash
npm run install:all
```

Or manually:
```bash
# Root
npm install

# Server
cd server && npm install

# Client
cd ../client && npm install
```

### 3. Configure environment variables

```bash
# Server
cd server
cp .env.example .env
# Edit .env with your values (defaults work for local dev)
```

The default `.env` values work out of the box for local development:
```
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/advanced_task_platform
JWT_SECRET=your_super_secret_jwt_key_change_in_production
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
CLIENT_URL=http://localhost:5173
```

### 4. Start development servers

From the project root:
```bash
npm run dev
```

This concurrently starts:
- **Backend** on http://localhost:5000
- **Frontend** on http://localhost:5173

Or start them separately:
```bash
npm run dev:server   # Backend only
npm run dev:client   # Frontend only
```

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user (protected) |

### Tasks (all protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | List tasks (paginated, filtered) |
| GET | `/api/tasks/stats` | Dashboard stats |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

### Jobs (all protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/jobs/email` | Queue an email job |
| GET | `/api/jobs/status/:id` | Get job status |
| GET | `/api/jobs/queues` | Queue statistics |
| GET | `/api/jobs/recent` | Recent jobs list |
| POST | `/api/jobs/retry/:id` | Retry failed job |

### Analytics (all protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/analytics/dashboard` | Global dashboard stats |
| GET | `/api/analytics/logs` | Activity log entries |
| GET | `/api/analytics/cache` | Redis cache stats |
| POST | `/api/analytics/cache/clear` | Flush cache (admin only) |

### Health
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server health check |

---

## API Testing Guide

Use any HTTP client (curl, Postman, Insomnia):

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com","password":"secret123"}'

# Login — copy the token from response
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"jane@example.com","password":"secret123"}'

# Create task (replace TOKEN)
curl -X POST http://localhost:5000/api/tasks \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"My first task","priority":"high","status":"pending"}'

# Queue email job
curl -X POST http://localhost:5000/api/jobs/email \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"to":"test@example.com","subject":"Hello","body":"Test email body"}'

# Get queue stats
curl http://localhost:5000/api/jobs/queues \
  -H "Authorization: Bearer TOKEN"
```

---

## Middleware Pipeline Explained

Every request passes through:

1. **Helmet** — Sets secure HTTP headers
2. **CORS** — Restricts allowed origins
3. **Rate Limiter** — 100 req/15min globally; 10 req/15min for auth routes
4. **Compression** — Gzip compresses API responses
5. **Body Parser** — JSON + URL-encoded body parsing
6. **Morgan** — HTTP request logging → Winston
7. **Route Handlers**
   - **Authenticate** — Verifies JWT, attaches `req.user`
   - **Validate** — Zod schema validation on body/query
   - **activityLogger** — Persists request logs to MongoDB
8. **Global Error Handler** — Catches all errors, formats responses
9. **404 Handler** — Catches unknown routes

---

## Queue System (BullMQ)

Four queues run concurrently:
- `email-queue` — Email sending & task reminders
- `reports-queue` — Report generation
- `notifications-queue` — Activity tracking
- `cleanup-queue` — Data cleanup

Job features:
- **Retry** — 3 automatic retries with exponential backoff
- **Delay** — Jobs can be scheduled N milliseconds in the future
- **Persistence** — All jobs tracked in MongoDB `jobs` collection
- **Workers** — 5 concurrent processors per queue

---

## Redis Caching

Cache strategy:
- **Task list** — Cached 5 minutes, invalidated on any write
- **Single task** — Cached 1 minute
- **Dashboard stats** — Cached 1 minute per user
- **User profile** — Cached 1 hour
- **Analytics** — Cached 1 minute, auto-refreshed by cron

Cache invalidation:
- Pattern-based deletion (`tasks:list:userId:*`)
- Individual key deletion on update/delete
- Manual flush via `/api/analytics/cache/clear` (admin)

---

## Scheduled Jobs (node-cron)

| Schedule | Job |
|----------|-----|
| Daily at 2:00 AM | Delete cancelled tasks older than 30 days |
| Every 30 minutes | Check for tasks due within 30 min, send reminders |
| Every 5 minutes | Invalidate dashboard cache |
| Every hour | Heartbeat health log |

---

## Logging

Winston creates rotating log files in `server/logs/`:
- `combined-YYYY-MM-DD.log` — All logs
- `error-YYYY-MM-DD.log` — Errors only
- `queue-YYYY-MM-DD.log` — Queue events
- `exceptions-YYYY-MM-DD.log` — Uncaught exceptions
- Logs auto-expire after 14 days and compress with gzip

Activity logs also persist to MongoDB (`activitylogs` collection) with TTL of 30 days.

---

## Frontend Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Landing page |
| `/login` | Login | JWT auth |
| `/register` | Register | New account |
| `/dashboard` | Dashboard | Stats, charts, recent activity |
| `/tasks` | Tasks | Full CRUD with filters & pagination |
| `/analytics` | Analytics | Charts, cache stats, trend data |
| `/queue` | Queue Monitor | Real-time queue stats, job list, send email |
| `/logs` | Logs | Activity log viewer with filters |
| `/profile` | Profile | User info & theme toggle |

---

## Performance Optimizations

- MongoDB indexes on all frequently queried fields
- Full-text search index on task title & description
- Paginated queries (never fetch unbounded collections)
- Redis caching eliminates redundant DB queries
- Response compression via gzip (saves ~70% bandwidth)
- TanStack Query client-side cache with `staleTime` tuning
- Background workers run outside the request-response cycle
- Async handler removes boilerplate try-catch overhead

---

## Security Checklist

- [x] Helmet HTTP headers
- [x] JWT verification middleware
- [x] bcryptjs password hashing (12 salt rounds)
- [x] Rate limiting (global + auth-specific)
- [x] Zod input validation on every endpoint
- [x] CORS origin whitelist
- [x] Environment variable secrets
- [x] MongoDB injection prevention (Mongoose sanitization)
- [x] Global error handler (no stack traces in production)
- [x] Account deactivation check on login

---

## Creating a ZIP (manual steps)

From the project root:
```bash
cd ..
zip -r advanced-task-platform.zip advanced-task-platform \
  --exclude "*/node_modules/*" \
  --exclude "*/.git/*" \
  --exclude "*/logs/*.log" \
  --exclude "*/.env"
```

---

## License

MIT — Built for educational and production demonstration purposes.
