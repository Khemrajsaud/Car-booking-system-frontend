/**
 * Read VITE_* env vars once and export typed constants.
 * Never read import.meta.env outside this file.
 */
export const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? "";

/** Base URL for relative asset paths (car images served by the backend). */
export const ASSETS_BASE_URL: string =
  import.meta.env.VITE_ASSETS_BASE_URL ?? "http://localhost:5000";
