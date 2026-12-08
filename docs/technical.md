# Technical Documentation

## Overview

Car Booking System Frontend is a React + TypeScript SPA built with Vite and Tailwind CSS v4. It provides public car browsing/booking flows and an admin dashboard for fleet, bookings, and user management.

## Stack

- React 19, React Router v7
- TypeScript 5.8 (strict, noEmit typecheck)
- Vite 7
- Tailwind CSS 4 (via @tailwindcss/vite)
- Axios for API calls
- lucide-react icons, react-hot-toast notifications

## Project Structure

- `src/components/ui` - reusable UI primitives
- `src/components/guards` - route guards (auth/role/guest)
- `src/features/*` - feature API modules (auth, cars, bookings, admin)
- `src/pages` - route-level pages (public + admin)
- `src/layouts` - layout shells
- `src/config` - brand, routes, env, constants
- `src/lib` - axios instance, storage, cn, format helpers
- `src/types` - shared TypeScript types

## Scripts

- `pnpm dev` - start dev server (port 5173)
- `pnpm build` - typecheck + production build
- `pnpm preview` - preview production build
- `pnpm lint` - eslint
- `pnpm typecheck` - tsc --noEmit

## Environment

See `.env.example`. API base URL configured via `src/config/env.ts`.

## Routing & Guards

Routes defined in `src/config/routes.ts`. Guards: `RequireAuth`, `RequireRole`, `GuestOnly`, plus legacy `AdminGuard`/`UserGuard`/`GuestGuard`.

## API Layer

Axios instance in `src/lib/axios.ts` with interceptors; feature modules in `src/features/*/api.ts` and `src/services/api.ts`.
