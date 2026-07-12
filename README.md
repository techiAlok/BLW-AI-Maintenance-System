# AI Maintenance Ticket Management System — BLW

**Banaras Locomotive Works** — MERN stack application for AI-assisted locomotive
maintenance ticket tracking.

> **Status: Module 1 of N — Folder Structure + Authentication**
> Ticket Management, Dashboard, AI features, Reports, User Management, and
> Notifications will be added in subsequent modules, each reviewed before
> moving to the next.

---

## Tech Stack

| Layer     | Technology                                              |
|-----------|----------------------------------------------------------|
| Frontend  | React 18 + Vite, Material UI 5, Redux Toolkit, React Router 6, Axios |
| Backend   | Node.js, Express.js, MongoDB + Mongoose, JWT, bcryptjs, Multer |
| AI        | OpenAI API (configurable to Gemini)                      |

## Project Structure

```
ai-maintenance-ticket-system/
├── backend/
│   ├── config/          # DB connection, app-wide constants/enums
│   ├── controllers/     # Route handler logic (MVC "C")
│   ├── models/          # Mongoose schemas (MVC "M")
│   ├── routes/          # Express routers
│   ├── middleware/      # auth (JWT), validation, error handling
│   ├── validators/      # express-validator rule sets
│   ├── utils/           # ApiError, token helpers, seed script
│   ├── uploads/         # (created at runtime) ticket image attachments
│   ├── app.js           # Express app (middleware + route mounting)
│   ├── server.js        # Entry point — connects DB, starts server
│   └── .env.example
│
└── frontend/
    └── src/
        ├── api/              # axios instance + interceptors
        ├── app/              # Redux store configuration
        ├── features/auth/    # authSlice (Redux) + authAPI
        ├── components/
        │   ├── common/       # ProtectedRoute, shared reusable UI
        │   └── layout/       # Navbar/Sidebar (added in Dashboard module)
        ├── pages/
        │   ├── auth/         # Login, Unauthorized
        │   └── Dashboard.jsx # placeholder — full module comes next
        ├── routes/           # AppRoutes.jsx — all route definitions
        ├── theme/            # MUI theme tokens (BLW palette)
        ├── App.jsx
        └── main.jsx
```

## Module 1 — What's Implemented

### Backend
- **User model** (`models/User.model.js`) — hashed passwords (bcrypt),
  role enum (`admin` / `engineer`), instance methods for JWT signing &
  password comparison, `toSafeObject()` to strip sensitive fields.
- **JWT auth middleware** (`middleware/auth.middleware.js`) — `protect`
  (verifies token, attaches `req.user`) and `authorize(...roles)` for
  role-based access control.
- **Global error handling** — custom `ApiError` class + centralized
  `errorHandler` normalizing Mongoose/JWT errors into clean JSON responses.
- **Validation layer** — `express-validator` chains wrapped in a reusable
  `validate()` middleware.
- **Auth REST API**:
  | Method | Endpoint                        | Access        | Description |
  |--------|----------------------------------|---------------|--------------|
  | POST   | `/api/v1/auth/login`            | Public        | Login, returns JWT + refresh token |
  | POST   | `/api/v1/auth/logout`           | Private       | Clears auth cookie |
  | GET    | `/api/v1/auth/me`               | Private       | Current user profile |
  | PUT    | `/api/v1/auth/update-password`  | Private       | Change own password |
  | POST   | `/api/v1/auth/register`         | Private/Admin | Create new Engineer/Admin account |
  | POST   | `/api/v1/auth/refresh-token`    | Public        | Exchange refresh token for new access token |
- **Seed script** (`npm run seed`) creates the first Admin account, since
  public self-registration is intentionally disabled (only Admins create
  accounts — matches the User Management requirement).
- Security middleware: `helmet`, `cors` (credentialed), `xss-clean`,
  `express-rate-limit` on auth routes, cookie-parser for httpOnly cookie flow.

### Frontend
- **Redux Toolkit `authSlice`** — `loginUser`, `fetchCurrentUser` (session
  rehydration on refresh), `logoutUser` thunks; persists token/user to
  `localStorage`.
- **Axios instance** with request interceptor (attaches Bearer token) and
  response interceptor (auto-logout + redirect on 401).
- **`ProtectedRoute`** — blocks unauthenticated access, supports
  `allowedRoles` prop for role-based route guarding, shows a loader while
  verifying an existing token on page refresh.
- **Login page** — custom BLW-branded UI (see design notes below),
  client-side validation, error alert, loading state.
- **Dashboard placeholder** — proves the full auth loop (login → protected
  route → role chip → logout) before the real Dashboard module is built.

### Design Notes
The visual identity is drawn from the subject itself — a locomotive
maintenance workshop — rather than a generic SaaS template:
- **Palette**: signal-cabin navy (`#0F2A43`) as the primary structural
  color, signal-amber (`#E8930A`) as the single accent for priority/action
  (echoing real lineside caution signals), cool workshop-gray background
  (`#F3F5F7`) instead of a stock warm cream.
- **Signature element**: the Login screen's left panel renders a converging
  rail-track motif in SVG — literal, not decorative, and doubles as the
  brand mark.

---

## Getting Started

### 1. Backend

```bash
cd backend
cp .env.example .env     # fill in MONGO_URI, JWT secrets, etc.
npm install
npm run seed              # creates the first Admin account
npm run dev                # starts on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev                # starts on http://localhost:5173
```

Log in with the credentials printed by the seed script
(default: `admin@blw.gov.in` / `Admin@12345` — **change immediately**).

---

## Next Modules (awaiting your confirmation)

2. Ticket Management (CRUD, Multer image uploads, auto-generated Ticket ID)
3. Dashboard (stats cards, pie chart, monthly graph, recent activity)
4. AI Features (categorization, cause/solution/priority suggestions, summary)
5. Reports (daily/weekly/monthly, PDF/Excel export)
6. User Management (Admin CRUD for Engineers)
7. Notifications (assigned/updated/closed)

Reply to proceed to **Module 2: Ticket Management**, or request changes to
Module 1 first.
