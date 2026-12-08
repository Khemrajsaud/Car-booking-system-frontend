import {
  type ButtonHTMLAttributes,
  type ReactNode,
  forwardRef,
} from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "accent" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  children: ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-primary text-on-primary hover:bg-primary-hover shadow-md shadow-primary/20 disabled:bg-neutral-200 disabled:text-neutral-400 disabled:shadow-none",
  secondary:
    "border border-border-strong bg-surface text-text hover:bg-surface-muted disabled:bg-neutral-100 disabled:text-neutral-400 disabled:border-neutral-200",
  accent:
    "bg-accent text-on-accent hover:bg-accent-600 disabled:bg-neutral-200 disabled:text-neutral-400 disabled:shadow-none",
  ghost:
    "bg-transparent text-text hover:bg-surface-muted disabled:text-neutral-400 disabled:cursor-not-allowed",
  danger:
    "border border-danger text-danger hover:bg-danger hover:text-on-primary disabled:bg-neutral-100 disabled:text-neutral-400 disabled:border-neutral-200",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-3 py-1.5 text-xs rounded-control",
  md: "px-4 py-3 text-sm rounded-control min-h-[44px]",
  lg: "px-6 py-4 text-sm rounded-card min-h-[44px]",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    variant = "primary",
    size = "md",
    loading = false,
    disabled,
    className,
    children,
    ...props
  }, ref) => (
    <button
      ref={ref}
      disabled={loading || disabled}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium transition-colors active:scale-95 disabled:cursor-not-allowed",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {loading && (
        <Loader2 size={14} className="animate-spin" aria-hidden="true" />
      )}
      {children}
    </button>
  )
);

Button.displayName = "Button";
