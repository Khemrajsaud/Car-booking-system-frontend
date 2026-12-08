import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { getToken } from "@/lib/storage";
import { ROUTES } from "@/config/routes";

/** Redirects unauthenticated users to /login. */
const RequireAuth = ({ children }: { children: ReactNode }) => {
  const token = getToken();
  const location = useLocation();

  if (!token) {
    return <Navigate to={ROUTES.login} state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default RequireAuth;
