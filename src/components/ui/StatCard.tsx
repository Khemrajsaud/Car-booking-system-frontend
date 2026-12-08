import { type ComponentType } from "react";
import { type LucideProps } from "lucide-react";
import { cn } from "@/lib/cn";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: ComponentType<LucideProps>;
  trend?: string;
  loading?: boolean;
  className?: string;
}

export const StatCard = ({
  label,
  value,
  icon: Icon,
  trend,
  loading = false,
  className,
}: StatCardProps) => (
  <div
    className={cn(
      "bg-surface border border-border rounded-card shadow-card",
      className
    )}
  >
    <div className="flex items-start justify-between mb-4">
      <div className="w-10 h-10 rounded-control flex items-center justify-center bg-primary-soft text-primary">
        <Icon size={18} className="text-on-primary" />
      </div>
      {trend && (
        <span className="flex items-center gap-1 type-small font-medium text-primary bg-primary-soft px-2 py-1 rounded-control">
          {trend}
        </span>
      )}
    </div>
    <p className="type-small font-medium uppercase tracking-wider mb-1 text-text-muted">
      {label}
    </p>
    <p className="type-h3 font-bold text-text">
      {loading ? <span className="animate-pulse">—</span> : value}
    </p>
  </div>
);
