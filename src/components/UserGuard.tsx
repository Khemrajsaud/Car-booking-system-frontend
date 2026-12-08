import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

interface UserGuardProps {
  children: ReactNode;
}

const UserGuard = ({ children }: UserGuardProps) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (token && (role === "owner" || role === "admin")) {
    return <Navigate to="/admin" replace />;
  }

  return <>{children}</>;
};

export default UserGuard;
