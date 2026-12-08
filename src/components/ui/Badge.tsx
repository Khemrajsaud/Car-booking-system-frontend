import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "success" | "warning" | "danger" | "primary" | "neutral";

interface BadgeProps {
  tone?: Tone;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

const toneClasses: Record<Tone, string> = {
  success: "bg-success-soft text-on-success-soft",
  warning: "bg-warning-soft text-on-warning-soft",
  danger:  "bg-danger-soft text-on-danger-soft",
  primary: "bg-primary-soft text-on-primary-soft",
  neutral: "bg-surface-muted text-text-muted",
};

export const Badge = ({
  tone = "neutral",
  icon,
  children,
  className,
}: BadgeProps) => (
  <span
    className={cn(
      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-control text-xs font-medium capitalize",
      toneClasses[tone],
      className
    )}
  >
    {icon}
    {children}
  </span>
);
