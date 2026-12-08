import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Car,
  CalendarCheck,
  Users,
  LogOut,
  ChevronRight,
  Menu,
  X,
  PlusCircle,
  type LucideIcon,
} from "lucide-react";
import { clearSession } from "@/lib/storage";
import { ROUTES } from "@/config/routes";

interface MenuItem {
  name: string;
  path: string;
  icon: LucideIcon;
}

const MENU: MenuItem[] = [
  { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { name: "Add Car", path: "/admin/cars", icon: PlusCircle },
  { name: "Manage Fleet", path: "/admin/fleet", icon: Car },
  { name: "Bookings", path: "/admin/bookings", icon: CalendarCheck },
  { name: "Users", path: "/admin/users", icon: Users },
];

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearSession();
    navigate(ROUTES.login);
  };

  return (
    <div className="flex min-h-screen bg-surface">
      <aside
        className="fixed lg:static inset-y-0 left-0 z-40 w-64 border-r flex flex-col transition-transform duration-300 bg-surface border-border"
      >
        <div className="px-6 py-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-on-primary font-black text-sm">C</span>
            </div>
            <span className="text-lg font-black tracking-tight text-text">
              Car<span className="text-primary">Go</span>
            </span>
          </Link>
          <button
            className="lg:hidden p-2 rounded-xl text-text-muted hover:text-primary transition-colors"
            onClick={() => {}}
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-6 mb-4">
          <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">
            Admin Panel
          </span>
        </div>

        <nav className="flex-1 px-3 space-y-1 mt-2">
          {MENU.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.name + item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? "bg-primary text-on-primary shadow-lg shadow-primary/20"
                    : "text-text-muted hover:bg-surface-muted hover:text-text"
                }`}
              >
                <Icon size={18} className={isActive ? "text-on-primary" : ""} />
                <span className="text-sm font-semibold">{item.name}</span>
                {isActive && <ChevronRight size={14} className="ml-auto" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 mt-auto space-y-2">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-muted">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-on-primary font-black text-sm">A</span>
            </div>
            <div>
              <p className="text-xs font-bold text-text">Admin</p>
              <p className="text-[10px] text-primary font-medium">Online</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold text-danger hover:bg-danger-soft hover:text-danger transition-all"
          >
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b flex items-center justify-between px-6 sticky top-0 z-20 backdrop-blur-md bg-surface/80 border-border">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 rounded-xl text-text-muted hover:text-primary transition-colors"
              onClick={() => {}}
            >
              <Menu size={20} />
            </button>
            <div>
              <h2 className="text-sm font-bold text-text">
                {MENU.find((m) => m.path === location.pathname)?.name ??
                  "Dashboard"}
              </h2>
              <p className="text-[10px] text-text-muted">CarGo Admin</p>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
