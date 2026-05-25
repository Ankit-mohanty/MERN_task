# 🚀 DevHub — Developer Dashboard

A **production-ready MERN Stack** application featuring JWT authentication, Google OAuth 2.0, and live integrations with **GitHub**, **OpenWeather**, and **News APIs**.

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite, Tailwind CSS, TanStack Query, Zustand, React Hook Form + Zod |
| Backend | Node.js, Express.js, Passport.js (JWT + Google OAuth) |
| Database | MongoDB (local) with Mongoose |
| Auth | JWT + Google OAuth 2.0 |
| External APIs | GitHub API, OpenWeather API, News API |
| Security | Helmet, CORS, express-rate-limit, bcryptjs |
| API Features | Rate limiting, retry logic (axios-retry), in-memory caching (node-cache), Zod validation, Morgan logging |

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- MongoDB running locally on port 27017
- Git

### 1 — Clone & Install

```bash
git clone <repo-url>
cd devhub

# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

### 2 — Configure Environment Variables

**Server** (`server/.env`):
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/devhub_db
JWT_SECRET=your_super_secret_jwt_key_min_32_chars
JWT_EXPIRES_IN=7d

# Google OAuth (see setup guide below)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
FRONTEND_URL=http://localhost:5173

# External APIs (optional — app works without them)
GITHUB_API_TOKEN=your_github_personal_access_token
OPENWEATHER_API_KEY=your_openweather_api_key
NEWS_API_KEY=your_newsapi_org_key
```

**Client** (`client/.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

### 3 — Start MongoDB

```bash
# macOS/Linux
mongod --dbpath /data/db

# Windows
"C:\Program Files\MongoDB\Server\<version>\bin\mongod.exe"

# With Homebrew (macOS)
brew services start mongodb-community
```

### 4 — Run the Application

Open **two terminals**:

```bash
# Terminal 1 — Backend
cd server
npm run dev

# Terminal 2 — Frontend
cd client
npm run dev
```

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **Health check**: http://localhost:5000/health

---

## 🔑 Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project → **APIs & Services** → **Credentials**
3. Click **Create Credentials** → **OAuth 2.0 Client IDs**
4. Application type: **Web application**
5. Add Authorized redirect URI: `http://localhost:5000/api/auth/google/callback`
6. Copy the **Client ID** and **Client Secret** into `server/.env`

---

## 🌐 External API Keys

| API | Where to get | Free tier |
|-----|-------------|-----------|
| GitHub API | [github.com/settings/tokens](https://github.com/settings/tokens) | 5,000 req/hr (no token: 60/hr) |
| OpenWeather | [openweathermap.org/api](https://openweathermap.org/api) | 1,000 req/day |
| News API | [newsapi.org](https://newsapi.org) | 100 req/day |

> **Note:** The app works without API keys — it will show a friendly error for the unavailable service.

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login with email/password |
| POST | `/api/auth/logout` | JWT | Logout |
| GET | `/api/auth/me` | JWT | Get current user |
| PATCH | `/api/auth/me` | JWT | Update profile |
| GET | `/api/auth/google` | Public | Initiate Google OAuth |
| GET | `/api/auth/google/callback` | Public | OAuth callback |

### Items (Protected CRUD)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items` | List items (filter, search, paginate) |
| POST | `/api/items` | Create item |
| GET | `/api/items/:id` | Get single item |
| PUT | `/api/items/:id` | Update item |
| DELETE | `/api/items/:id` | Delete item |
| GET | `/api/items/saved/external` | Get saved API data |
| POST | `/api/items/saved/external` | Save API data |
| DELETE | `/api/items/saved/external/:id` | Remove saved data |

### External APIs (Protected + Rate Limited)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/external/github/user/:username` | GitHub user profile |
| GET | `/api/external/github/repos/:username` | User's repositories |
| GET | `/api/external/github/search?q=query` | Search repositories |
| GET | `/api/external/weather?city=London` | Current weather + forecast |
| GET | `/api/external/news?category=technology` | Top headlines |
| GET | `/api/external/cache/stats` | Cache statistics |
| DELETE | `/api/external/cache` | Clear cache |

---

## 🏗️ Project Structure

```
devhub/
├── server/
│   ├── config/         # DB + Passport config
│   ├── controllers/    # Route handlers
│   ├── middleware/      # Auth, error, rate limit, validate
│   ├── models/         # Mongoose schemas
│   ├── routes/         # Express routers
│   ├── services/       # Business logic
│   ├── validations/    # Zod schemas
│   ├── utils/          # ApiError, ApiResponse, jwt
│   ├── constants/      # HTTP codes, messages
│   ├── cache/          # node-cache service
│   ├── providers/      # Axios clients with retry
│   ├── app.js          # Express app setup
│   └── server.js       # Entry point
│
└── client/
    └── src/
        ├── api/         # Axios instance + API functions
        ├── components/  # Reusable UI components
        ├── hooks/       # TanStack Query hooks
        ├── layouts/     # Auth + Dashboard layouts
        ├── pages/       # Route pages
        ├── routes/      # Protected route wrappers
        ├── store/       # Zustand stores
        ├── validations/ # Zod schemas
        ├── styles/      # Tailwind globals
        ├── App.jsx      # Router + providers
        └── main.jsx     # Entry point
```

---

## 🔒 Advanced API Features

### Rate Limiting
- General API: 200 requests / 15 minutes
- Auth routes: 10 requests / 15 minutes
- External APIs: 30 requests / minute

### Retry Logic
External API calls auto-retry up to 3 times with exponential backoff (1s → 2s → 4s) on network errors or 5xx responses.

### Caching
In-memory cache (node-cache) with configurable TTL:
- GitHub user: 5 min | GitHub repos: 3 min
- Weather: 10 min | News: 5 min

### Error Handling
Global error middleware handles Mongoose errors, JWT errors, and wraps all async handlers. Consistent JSON error responses with proper HTTP status codes.

---

## 🔐 Authentication Flow

**JWT Login:**
1. `POST /api/auth/login` → validate credentials → return JWT token
2. Client stores token in localStorage + Zustand store
3. Axios interceptor attaches `Authorization: Bearer <token>` to every request
4. `protect` middleware verifies JWT via Passport JWT strategy

**Google OAuth:**
1. User clicks "Continue with Google" → redirected to `/api/auth/google`
2. Passport initiates OAuth with Google
3. Google redirects to `/api/auth/google/callback`
4. Passport finds/creates user → generates JWT → redirects to `/oauth/success?token=<jwt>`
5. Frontend extracts token, fetches user, stores in state

---

## 🧪 Test Credentials

Register any account on the `/register` page, or use Google OAuth.

---

## 📝 License

MIT — free to use, modify, and distribute.
