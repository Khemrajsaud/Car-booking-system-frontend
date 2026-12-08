# Inception

## Purpose

This document captures the inception of the Car Booking System frontend: goals, scope, and initial decisions.

## Goals

- Allow customers to browse available cars, view details, and book.
- Provide an admin dashboard to manage fleet, bookings, and users.
- Deliver a responsive, modern UI with a consistent design system.

## Scope (v1)

- Public pages: Home, Cars, Car Details, Booking, Login, Signup.
- Admin pages: Dashboard, Cars, Fleet, Bookings, Users.
- Authentication with role-based access (admin vs user).
- API integration with a backend car-booking service.

## Initial Decisions

- Vite + React + TypeScript for fast DX and type safety.
- Tailwind CSS v4 with a custom theme in `src/styles`.
- Feature-based API modules under `src/features`.
- Reusable UI primitives in `src/components/ui`.
- Route guards for auth/role enforcement.

## Non-Goals (v1)

- Payments integration.
- Real-time notifications.
- Offline support.

## Next Steps

- Complete backend integration and end-to-end booking flow.
- Add tests and CI.
- Polish accessibility and performance.
