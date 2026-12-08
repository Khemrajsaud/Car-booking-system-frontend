import type { ReactNode } from "react";
import RequireRole from "./guards/RequireRole";
import { ADMIN_ROLES } from "@/config/constants";

/** Allows only owner/admin roles through; redirects others. */
const AdminGuard = ({ children }: { children: ReactNode }) => (
  <RequireRole roles={ADMIN_ROLES}>{children}</RequireRole>
);

export default AdminGuard;
