import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { getToken, getRole } from "@/lib/storage";
import { ROUTES } from "@/config/routes";
import type { UserRole } from "@/types";

interface RequireRoleProps {
  roles: UserRole[];
  children: ReactNode;
}

/**
 * Redirects to /login if not authenticated,
 * or to / if the user's role is not in the allowed list.
 */
const RequireRole = ({ roles, children }: RequireRoleProps) => {
  const token = getToken();
  const role = getRole();

  if (!token) return <Navigate to={ROUTES.login} replace />;
  if (!role || !roles.includes(role)) return <Navigate to={ROUTES.home} replace />;

  return <>{children}</>;
};

export default RequireRole;
