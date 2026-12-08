import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { getToken, getRole } from "@/lib/storage";
import { ROUTES } from "@/config/routes";
import { ADMIN_ROLES } from "@/config/constants";

/** Redirects authenticated users away from guest-only pages (login, signup). */
const GuestOnly = ({ children }: { children: ReactNode }) => {
  const token = getToken();
  const role = getRole();

  if (!token) return <>{children}</>;

  return (
    <Navigate
      to={role && ADMIN_ROLES.includes(role) ? ROUTES.admin.root : ROUTES.home}
      replace
    />
  );
};

export default GuestOnly;
