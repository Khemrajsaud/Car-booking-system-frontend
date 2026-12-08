/** All client-side route paths in one place — no hardcoded strings in components. */
export const ROUTES = {
  home: "/",
  cars: "/cars",
  carDetails: (id: string) => `/car-details/${id}`,
  booking: "/booking",
  bookingCar: (id: string) => `/booking/${id}`,
  login: "/login",
  signup: "/signup",

  admin: {
    root: "/admin",
    cars: "/admin/cars",
    fleet: "/admin/fleet",
    bookings: "/admin/bookings",
    users: "/admin/users",
  },
} as const;
