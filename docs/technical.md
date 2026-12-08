# Technical Documentation

## 1. Overview

Car Booking System Frontend is a React + TypeScript single-page application (SPA) built with Vite and Tailwind CSS v4. It serves two audiences:

- Customers: browse cars, view details, book, and manage their bookings.
- Admins: manage fleet, cars, bookings, and users via a dashboard.

## 2. Tech Stack

- React 19 + React DOM
- React Router v7
- TypeScript 5.8 (strict; `tsc --noEmit` typecheck)
- Vite 7 (dev server + build)
- Tailwind CSS 4 (via `@tailwindcss/vite`)
- Axios (HTTP client)
- lucide-react (icons), react-hot-toast (notifications)
- Fonts: Inter Variable, Plus Jakarta Sans Variable

## 3. Project Structure

```
frontend/
├── docs/                 # project documentation
├── public/               # static assets
├── src/
│   ├── App.tsx           # root component / router
│   ├── main.tsx          # entry point
│   ├── components/
│   │   ├── ui/           # reusable UI primitives (Button, Card, Modal, ...)
│   │   └── guards/       # route guards (RequireAuth, RequireRole, GuestOnly)
│   ├── config/           # brand, routes, env, constants
│   ├── features/         # feature API modules
│   │   ├── auth/api.ts
│   │   ├── cars/api.ts
│   │   ├── bookings/api.ts
│   │   └── admin/api.ts
│   ├── layouts/          # layout shells (PublicLayout)
│   ├── lib/              # axios instance, storage, cn, format
│   ├── pages/            # route-level pages (public + admin/*)
│   ├── services/         # re-exports (api)
│   ├── styles/           # base, theme, animations CSS
│   ├── types/            # shared TypeScript types
│   └── utils/            # helpers (carImage)
├── index.html
├── vite.config.ts
├── tsconfig.json
├── eslint.config.ts
└── package.json
```

## 4. Architecture

### 4.1 Component Layers

1. **UI primitives** (`src/components/ui`) — stateless, reusable, design-system components.
2. **Guards** (`src/components/guards`, plus legacy `AdminGuard`/`UserGuard`/`GuestGuard`) — route protection.
3. **Pages** (`src/pages`) — route-level containers composing UI + feature APIs.
4. **Layouts** (`src/layouts`) — shared shells (navbar/footer).

### 4.2 State & Data Flow

- No global state library; component-local state with hooks.
- Server state fetched directly in pages/components via feature API modules.
- Auth token persisted in localStorage (`src/lib/storage.ts`) and attached by Axios interceptor.

### 4.3 Routing

Routes centralized in `src/config/routes.ts` (`ROUTES`). Admin routes nested under `/admin`. Guards wrap protected routes.

### 4.4 Styling

Tailwind CSS 4 with custom theme tokens in `src/styles/theme.css`, base in `src/styles/base.css`, animations in `src/styles/animations.css`. Utility `cn()` in `src/lib/cn.ts` merges classes.

## 5. API Design

### 5.1 HTTP Client

- Single Axios instance (`src/lib/axios.ts`), re-exported by `src/services/api.ts`.
- `baseURL` = `VITE_API_BASE_URL` (empty in dev; Vite proxy forwards `/api`, `/admin`, `/users` to `localhost:5000`).
- Request interceptor attaches `Authorization: Bearer <token>` from storage.

### 5.2 Endpoints

**Auth** (`src/features/auth/api.ts`)
- `POST /api/auth/login` → `{ token, user }` (`LoginResponse`)
- `POST /api/auth/signup` → void

**Cars** (`src/features/cars/api.ts`)
- `GET /admin/cars` → `Car[]`
- `GET /admin/cars/:id` → `Car`
- `GET /admin/cars/:id/recommendations` → `CarWithSimilarity[]`

**Bookings** (`src/features/bookings/api.ts`)
- `GET /api/bookings/user/:userId` → `BookingWithDetails[]`
- `GET /api/bookings/all` → `BookingWithUserDetails[]`
- `POST /api/bookings` → void (payload: car_id, start_date, end_date)
- `PATCH /api/bookings/:bookingId/status` → void (payload: status)

**Admin** (`src/features/admin/api.ts`)
- `GET /admin/cars` → `Car[]`
- `POST /admin/cars` → void (multipart/form-data)
- `PUT /admin/cars/:id` → void (partial Car)
- `DELETE /admin/cars/:id` → void
- `GET /users` → `User[]`

### 5.3 Assets

Car images served by backend; base URL `VITE_ASSETS_BASE_URL` (default `http://localhost:5000`). Helpers in `src/utils/carImage.ts`.

## 6. Environment Variables

| Variable | Purpose | Default |
|---|---|---|
| `VITE_API_BASE_URL` | API base URL | `""` (dev proxy) |
| `VITE_ASSETS_BASE_URL` | Backend asset base URL | `http://localhost:5000` |

See `.env.example`.

## 7. Scripts

- `pnpm dev` — Vite dev server (port 5173)
- `pnpm build` — `tsc --noEmit && vite build`
- `pnpm preview` — preview production build
- `pnpm lint` — ESLint
- `pnpm typecheck` — `tsc --noEmit`

## 8. Type System

Shared types in `src/types/index.ts`: `Car`, `User`, `Booking`, `BookingWithDetails`, `BookingWithUserDetails`, `BookingStatus`, `LoginResponse`, `CarWithSimilarity`.

## 9. Security

- Bearer token auth via interceptor.
- Role-based route guards.
- No secrets committed; env vars for configuration.

## 10. Conventions

- Path alias `@/` → `src/`.
- No hardcoded route strings; use `ROUTES`.
- Read env only via `src/config/env.ts`.
- Feature APIs isolated in `src/features/*/api.ts`.
