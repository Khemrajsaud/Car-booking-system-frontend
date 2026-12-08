import type { AuthUser, UserRole } from "@/types";

// ── keys ──────────────────────────────────────────────────────────────────────
const KEYS = {
  token: "token",
  role: "role",
  user: "user",
} as const;

// ── token ─────────────────────────────────────────────────────────────────────
export const getToken = (): string | null => localStorage.getItem(KEYS.token);

// ── session ───────────────────────────────────────────────────────────────────
export const setSession = (token: string, user: AuthUser): void => {
  localStorage.setItem(KEYS.token, token);
  localStorage.setItem(KEYS.role, user.role);
  localStorage.setItem(KEYS.user, JSON.stringify(user));
};

export const clearSession = (): void => {
  localStorage.removeItem(KEYS.token);
  localStorage.removeItem(KEYS.role);
  localStorage.removeItem(KEYS.user);
};

export const getUser = (): AuthUser | null => {
  try {
    const raw = localStorage.getItem(KEYS.user);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
};

export const getRole = (): UserRole | null =>
  (localStorage.getItem(KEYS.role) as UserRole | null);
