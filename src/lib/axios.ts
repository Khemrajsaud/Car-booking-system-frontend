import axios from "axios";
import { getToken } from "./storage";

/**
 * Shared Axios instance for all API calls.
 * In development the Vite proxy forwards /api, /admin, /users to localhost:5000.
 * In production set VITE_API_BASE_URL env var.
 */
const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "",
});

API.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
