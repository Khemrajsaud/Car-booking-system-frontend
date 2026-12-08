import { useEffect, useState, type ComponentType } from "react";
import {
  Car,
  Users,
  Calendar,
  TrendingUp,
  Plus,
  ArrowRight,
  type LucideProps,
} from "lucide-react";
import type { Car as CarType } from "@/types";
import { fetchAdminCars, fetchUsers } from "@/features/admin/api";
import { useNavigate } from "react-router-dom";
import { StatCard, Card } from "@/components/ui";
import { ROUTES } from "@/config/routes";

interface StatItem {
  label: string;
  value: number | string;
  icon: ComponentType<LucideProps>;
  color: string;
  trend: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ cars: 0, users: 0 });
  const [recentCars, setRecentCars] = useState<CarType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchAdminCars(), fetchUsers()])
      .then(([carsRes, usersRes]) => {
        setStats({ cars: carsRes.length, users: usersRes.length });
        setRecentCars(carsRes.slice(0, 5));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const STATS: StatItem[] = [
    { label: "Total Fleet", value: stats.cars, icon: Car, color: "bg-brand-600", trend: "+12%" },
    { label: "Active Users", value: stats.users, icon: Users, color: "bg-blue-600", trend: "+5%" },
    { label: "Total Bookings", value: 0, icon: Calendar, color: "bg-violet-600", trend: "+18%" },
    { label: "Revenue", value: "Rs.4.5L", icon: TrendingUp, color: "bg-orange-500", trend: "+8%" },
  ];

  return (
    <div className="bg-surface space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-text">
            Good morning, <span className="text-brand-500">Admin</span> 👋
          </h1>
          <p className="text-sm mt-1 text-text-muted">
            Here&apos;s what&apos;s happening with your fleet today.
          </p>
        </div>
        <button
          onClick={() => navigate(ROUTES.admin.cars)}
          className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-brand-600/20 active:scale-95"
        >
          <Plus size={16} /> Add New Car
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STATS.map((s) => {
          const Icon = s.icon;
          return (
            <StatCard
              key={s.label}
              label={s.label}
              value={loading ? "—" : s.value}
              icon={Icon}
              trend={s.trend}
              loading={loading}
            />
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 Card border-border p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-black text-base text-text">Recent Fleet</h2>
            <button
              onClick={() => navigate(ROUTES.admin.fleet)}
              className="flex items-center gap-1 text-xs font-bold text-brand-600 hover:text-brand-500"
            >
              View All <ArrowRight size={13} />
            </button>
          </div>
          <div className="divide-y divide-border">
            {loading
              ? Array(4)
                  .fill(0)
                  .map((_, i) => (
                    <div
                      key={i}
                      className="py-3 flex items-center gap-3 animate-pulse"
                    >
                      <div className="w-12 h-10 rounded-xl bg-neutral-100" />
                      <div className="flex-1 space-y-1.5">
                        <div className="h-3 w-32 rounded bg-neutral-100" />
                        <div className="h-2 w-20 rounded bg-neutral-100" />
                      </div>
                    </div>
                  ))
              : recentCars.map((car) => (
                  <div
                    key={car.car_id}
                    className="py-3 flex items-center gap-3"
                  >
                    <img
                      src={car.image ?? ""}
                      alt={car.model}
                      className="w-14 h-10 rounded-xl object-contain p-1 bg-neutral-100"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=100";
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-text truncate">
                        {car.brand} {car.model}
                      </p>
                      <p className="text-xs text-text-muted">
                        {car.type} · {car.fuel_type}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-black text-brand-500">
                        Rs.{Number(car.price_per_day).toLocaleString()}
                      </p>
                      <p className="text-[10px] text-text-muted">/day</p>
                    </div>
                  </div>
                ))}
          </div>
        </div>

        <div className="space-y-4">
          <Card border-border p-5>
            <h2 className="font-black text-base mb-4 text-text">
              Quick Actions
            </h2>
            <div className="space-y-2">
              {[
                { label: "Add New Car", path: ROUTES.admin.cars, color: "bg-brand-600" },
                { label: "Manage Fleet", path: ROUTES.admin.fleet, color: "bg-blue-600" },
                { label: "View Users", path: ROUTES.admin.users, color: "bg-violet-600" },
              ].map((a) => (
                <button
                  key={a.label}
                  onClick={() => navigate(a.path)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-white text-sm font-bold ${a.color} hover:opacity-90 transition-all active:scale-95`}
                >
                  {a.label} <ArrowRight size={15} />
                </button>
              ))}
            </div>
          </Card>

          <div className="rounded-2xl bg-brand-600 p-5 relative overflow-hidden">
            <TrendingUp
              className="absolute -right-4 -bottom-4 text-white/10"
              size={100}
            />
            <p className="text-brand-100 text-xs font-bold uppercase tracking-wider mb-1">
              Monthly Revenue
            </p>
            <p className="text-white text-3xl font-black">Rs. 4,50,000</p>
            <p className="text-brand-200 text-xs mt-2">↑ 8% from last month</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
