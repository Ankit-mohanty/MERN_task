# FormVault — Advanced Form Validation & Dynamic DOM Manipulation

A production-grade React application demonstrating:
- Advanced form validation (React Hook Form + Yup)
- Dynamic DOM manipulation (live preview, field arrays, counters)
- SPA routing with React Router v6 (protected routes, 404 page)
- Dark/Light mode with CSS custom properties
- Toast notifications, localStorage persistence

---

## Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# 1. Enter project directory
cd formvault

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build optimized production bundle |
| `npm run preview` | Preview production build locally |

---

## Feature Walkthrough

### 1. Register Page (`/register`)
- **9+ validation rules** enforced in real-time via Yup schema
- **Password strength meter** with 5 individual checks
- **Password visibility toggle** on both password fields
- **Live Preview panel** — username and role update as you type
- **Field status panel** — green/red dot per field, live
- **Dynamic skills** — add up to 10 skills, remove any
- **Bio character counter** — tracks 0/200 live
- **Form reset** with toast confirmation

### 2. Dashboard (`/dashboard`)
> Protected route — redirects to `/login` if not authenticated.
> After registering, you're auto-logged in.

- **Search** — debounced, searches username/email/bio/skills
- **Role filter tabs** — with per-role counts
- **Sort** — newest, oldest, A→Z
- **User cards** — animated entry, smooth removal
- **LocalStorage persistence** — data survives page refresh

### 3. Demo Login (`/login`)
The dashboard is protected. Demo password: `Demo@1234`

### 4. About Page (`/about`)
- Full tech stack explanation
- Key React concepts explained
- Folder structure overview

### 5. 404 Page
Visit any invalid URL to see the custom 404 page with back navigation.

---

## Validation Rules Summary

| Field | Rules |
|---|---|
| Username | Required, 3–20 chars, letters/numbers/underscores, must start with a letter |
| Email | Required, valid email format (regex) |
| Phone | Required, 10-digit Indian mobile (starts with 6–9) |
| Password | Required, min 8 chars, uppercase, lowercase, number, special character |
| Confirm Password | Required, must match password exactly |
| Bio | Optional, max 200 characters |
| Website | Optional, must be a valid URL with https:// |
| Role | Required, must be one of predefined values |
| Skills | At least 1 skill required |
| Terms | Must be checked |

---

## Folder Structure

```
formvault/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx           # Responsive navbar, dark mode toggle
│   │   │   └── Navbar.module.css
│   │   └── ui/
│   │       ├── Button.jsx           # Reusable button (variants + loading)
│   │       ├── Button.module.css
│   │       ├── InputField.jsx       # Reusable input (icons, errors, hints)
│   │       ├── InputField.module.css
│   │       ├── PasswordStrength.jsx # Strength bar + checklist
│   │       ├── PasswordStrength.module.css
│   │       ├── UserCard.jsx         # User display card
│   │       └── UserCard.module.css
│   ├── context/
│   │   ├── AuthContext.jsx          # isAuthenticated, login, logout
│   │   ├── ThemeContext.jsx         # theme, toggle (dark/light)
│   │   └── UserContext.jsx          # users array, addUser, removeUser
│   ├── hooks/
│   │   ├── useDebounce.js           # Debounce a value by N ms
│   │   └── useLocalStorage.js       # useState synced to localStorage
│   ├── pages/
│   │   ├── Home.jsx / .module.css
│   │   ├── Register.jsx / .module.css
│   │   ├── Dashboard.jsx / .module.css
│   │   ├── About.jsx / .module.css
│   │   ├── Login.jsx / .module.css
│   │   └── NotFound.jsx / .module.css
│   ├── routes/
│   │   └── ProtectedRoute.jsx       # Redirects unauthenticated users
│   ├── styles/
│   │   └── global.css               # CSS variables, theme tokens, resets
│   ├── utils/
│   │   └── validationSchema.js      # Yup schema + getPasswordStrength()
│   ├── App.jsx                      # BrowserRouter + all Routes
│   └── main.jsx                     # ReactDOM.createRoot + providers
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Create a ZIP file

### On Windows (PowerShell)
```powershell
Compress-Archive -Path .\formvault -DestinationPath formvault.zip
```

### On macOS / Linux
```bash
zip -r formvault.zip formvault/ --exclude "*/node_modules/*" --exclude "*/.git/*"
```

### Using npm (cross-platform)
```bash
npm install -g archiver-cli
archiver formvault.zip formvault/ --ignore node_modules --ignore .git
```

---

## Concepts Used

### React Hook Form + Yup
RHF uses uncontrolled inputs (refs) by default — zero re-renders on each keystroke. The `yupResolver` bridges the Yup schema to RHF's validation pipeline. `mode: 'onChange'` triggers validation on every change for real-time feedback.

### useFieldArray
Manages the dynamic skills list. Each field has a stable `id` from RHF so React's reconciler can diff correctly when fields are added or removed mid-list.

### Context API
Three separate contexts (Theme, User, Auth) avoid prop drilling. Each is small and focused — no single mega-context that causes unnecessary re-renders.

### Protected Routes
`ProtectedRoute` checks `isAuthenticated` from AuthContext. If false, it redirects to `/login` with the attempted location stored in `state`. After login, the app navigates to the originally-requested page.

### CSS Custom Properties (Theming)
All colors and shadows are CSS variables on `:root`. Switching to dark mode means setting `data-theme="dark"` on `<html>`, which triggers the `[data-theme="dark"]` selector overrides. No JavaScript style manipulation.

### useDebounce
The dashboard search is debounced at 250ms. Without this, filtering runs on every single keypress — fine for small lists, but bad practice for larger datasets or async searches.
