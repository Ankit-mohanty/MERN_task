# TaskFlow — Secure MERN Stack Dashboard

A production-ready full-stack application demonstrating secure user authentication, role-based authorization, and protected CRUD operations built with the MERN stack.

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite, Tailwind CSS, Zustand, React Hook Form + Zod |
| Backend | Node.js, Express.js, MVC Architecture |
| Database | MongoDB (local), Mongoose |
| Auth | JWT, bcryptjs, HTTP-only Cookies + Bearer Token |
| Security | Helmet, CORS, express-rate-limit, Zod validation |

---

## 📁 Project Structure

```
mern-auth-project/
├── server/                    # Express backend
│   ├── config/                # DB + JWT config
│   ├── constants/             # App-wide constants
│   ├── controllers/           # Route handlers
│   ├── middleware/            # Auth, validation, error handlers
│   ├── models/                # Mongoose schemas
│   ├── routes/                # Express routers
│   ├── services/              # Business logic layer
│   ├── utils/                 # asyncHandler, AppError, apiResponse
│   ├── validations/           # Zod schemas
│   ├── app.js                 # Express app setup
│   └── server.js              # Entry point
│
└── client/                    # React frontend
    └── src/
        ├── api/               # Axios instance + API modules
        ├── components/        # Reusable UI + layout components
        ├── hooks/             # useAuth, useTasks
        ├── layouts/           # AuthLayout, DashboardLayout
        ├── pages/             # All page components
        ├── routes/            # ProtectedRoute, GuestRoute
        ├── store/             # Zustand stores (auth, theme)
        ├── validations/       # Zod schemas
        └── styles/            # Global CSS
```

---

## ⚙️ Prerequisites

- **Node.js** v18+
- **MongoDB** (running locally)

### Install & Start MongoDB on your system:

**macOS (Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Ubuntu/Debian:**
```bash
sudo apt install -y mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

**Windows:**
Download and install from https://www.mongodb.com/try/download/community  
Then start the MongoDB service from Services or run `mongod`.

Verify MongoDB is running:
```bash
mongosh
# Should connect to mongodb://127.0.0.1:27017
```

---

## 🛠️ Installation & Setup

### 1. Clone / Extract the project

```bash
cd mern-auth-project
```

### 2. Set up server environment

```bash
cp server/.env.example server/.env
```

Edit `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mern_auth_project
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters_long
JWT_EXPIRES_IN=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### 3. Set up client environment

```bash
cp client/.env.example client/.env
```

`client/.env` (already correct for local dev):
```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Install all dependencies

```bash
# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

Or from root:
```bash
npm run install:all
```

---

## ▶️ Running the Application

Open **two terminals**:

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
# Client runs on http://localhost:5173
```

Open your browser at **http://localhost:5173**

---

## 🌐 API Endpoints

### Authentication
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login user |
| POST | `/api/auth/logout` | Public | Logout user |
| GET | `/api/auth/me` | Protected | Get current user |
| PUT | `/api/auth/profile` | Protected | Update profile |

### Tasks (All Protected)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all tasks (supports `?search=&status=&priority=&page=&limit=`) |
| GET | `/api/tasks/stats` | Get task statistics |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

---

## 🔐 Authentication Flow

1. **Register** → POST `/api/auth/register` with name/email/password
2. Server hashes password with bcryptjs (12 rounds), saves user
3. Server generates JWT (`id` + `role` payload), sets HTTP-only cookie + returns token in body
4. Frontend stores token in `localStorage` and Zustand store
5. Every API request attaches `Authorization: Bearer <token>` header via Axios interceptor
6. **Protect middleware** on server verifies JWT, loads user from DB, attaches to `req.user`
7. **restrictTo** middleware checks `req.user.role` for role-based access

---

## 🛡️ Authorization

- **Normal users** can only create, read, update, delete **their own** tasks
- **Admin users** can access and manage **all** tasks
- Role is stored in JWT payload and MongoDB
- To make a user admin, update directly in MongoDB:
  ```bash
  mongosh mern_auth_project
  db.users.updateOne({ email: "your@email.com" }, { $set: { role: "admin" } })
  ```

---

## 🧪 API Testing Guide

Using **curl** or **Postman/Insomnia**:

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"Password1"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"Password1"}'
```
Copy the `token` from the response.

### Create Task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"title":"My first task","priority":"high","status":"pending"}'
```

### Get All Tasks
```bash
curl http://localhost:5000/api/tasks \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 📦 Creating a ZIP File

### macOS / Linux:
```bash
cd ..  # Go to parent directory of mern-auth-project
zip -r mern-auth-project.zip mern-auth-project \
  --exclude "*/node_modules/*" \
  --exclude "*/.git/*" \
  --exclude "*/dist/*"
```

### Windows (PowerShell):
```powershell
Compress-Archive -Path mern-auth-project -DestinationPath mern-auth-project.zip
# (manually remove node_modules from zip if present)
```

---

## 🔑 Key Features

- ✅ JWT Authentication (Bearer + HTTP-only Cookie)
- ✅ Password hashing with bcryptjs (12 rounds)
- ✅ Role-based authorization (admin/user)
- ✅ Protected API routes + protected frontend routes
- ✅ Full CRUD for tasks with ownership enforcement
- ✅ Pagination, search, and filtering
- ✅ Zod validation on both frontend and backend
- ✅ Centralized error handling
- ✅ Rate limiting (global + auth endpoints)
- ✅ Helmet security headers
- ✅ Dark/Light mode
- ✅ Responsive design
- ✅ Toast notifications
- ✅ Persistent auth state
- ✅ Clean MVC architecture

---

## 🧩 Frontend-Backend Connection

The Vite dev server proxies `/api` requests to `http://localhost:5000` via `vite.config.js`.  
In production, set `VITE_API_URL` in `.env` and configure your reverse proxy (nginx/caddy) accordingly.

The Axios instance (`src/api/axiosInstance.js`) automatically:
- Attaches the JWT Bearer token from localStorage on every request
- Redirects to `/login` on 401 responses
- Sends credentials (cookies) with `withCredentials: true`

---

## 📌 Environment Variables Reference

### Server (`server/.env`)
| Variable | Description | Default |
|---|---|---|
| `PORT` | Server port | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/mern_auth_project` |
| `JWT_SECRET` | Secret key for JWT signing (min 32 chars) | — |
| `JWT_EXPIRES_IN` | JWT expiry duration | `7d` |
| `NODE_ENV` | Environment | `development` |
| `CLIENT_URL` | Frontend URL for CORS | `http://localhost:5173` |

### Client (`client/.env`)
| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |
