import {
  type SelectHTMLAttributes,
  forwardRef,
} from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helper?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, helper, className, ...props }, ref) => {
    const selectId = props.id || "select";
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={selectId} className="block type-small font-medium text-text mb-1.5">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            {...props}
            className={cn(
              "w-full bg-surface border border-border-strong rounded-control px-4 py-3 outline-none",
              "focus:border-primary focus:ring-1 focus:ring-primary",
              "text-text transition-all appearance-none",
              error ? "border-danger focus:border-danger focus:ring-danger" : "",
              className
            )}
            aria-invalid={error ? true : undefined}
          />
          <ChevronDown
            size={16}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
          />
        </div>
        {error && (
          <p id={`${selectId}-message`} className="mt-1 type-small text-danger">
            {error}
          </p>
        )}
        {helper && !error && (
          <p id={`${selectId}-message`} className="mt-1 type-small text-text-muted">
            {helper}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";
