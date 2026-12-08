import type { UserRole, BookingStatus } from "@/types";

export const ROLES: Record<string, UserRole> = {
  user: "user",
  owner: "owner",
  admin: "admin",
};

/** Roles that can access the admin panel. */
export const ADMIN_ROLES: UserRole[] = ["owner", "admin"];

export const BOOKING_STATUSES: BookingStatus[] = [
  "pending",
  "confirmed",
  "cancelled",
  "completed",
];

export const CAR_TYPES = [
  "All",
  "SUV",
  "Sedan",
  "Hatchback",
  "MPV",
  "Pickup",
  "Crossover",
] as const;

export const FUEL_TYPES = [
  "All",
  "Petrol",
  "Diesel",
  "Electric",
  "Hybrid",
] as const;

export const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "Cars", path: "/cars" },
  { name: "My Bookings", path: "/booking" },
] as const;

export const ADMIN_NAV_LINKS = [
  { name: "Dashboard", path: "/admin" },
  { name: "Add Car", path: "/admin/cars" },
  { name: "Manage Fleet", path: "/admin/fleet" },
  { name: "Bookings", path: "/admin/bookings" },
  { name: "Users", path: "/admin/users" },
] as const;
