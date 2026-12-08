import {
  type InputHTMLAttributes,
  type ReactNode,
  forwardRef,
} from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: ReactNode;
  error?: string;
  helper?: string;
  showPassword?: boolean;
  toggleShowPassword?: () => void;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({
    label,
    icon,
    error,
    helper,
    showPassword,
    toggleShowPassword,
    className,
    ...props
  }, ref) => {
    const inputId = props.id || "input";
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block type-small font-medium text-text mb-1.5"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <span
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
            >
              {icon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            {...props}
            type={showPassword ? "text" : "password"}
            className={cn(
              "w-full bg-surface border border-border-strong rounded-control px-4 py-3 outline-none",
              "focus:border-primary focus:ring-1 focus:ring-primary",
              "text-text placeholder-text-muted transition-all",
              icon ? "pl-10 pr-10" : "px-4",
              error
                ? "border-danger focus:border-danger focus:ring-danger"
                : "",
              showPassword ? "pr-10" : "",
              className
            )}
            aria-invalid={error ? true : undefined}
            aria-describedby={
              error || helper ? `${inputId}-message` : undefined
            }
          />
          {showPassword && toggleShowPassword && (
            <button
              type="button"
              onClick={toggleShowPassword}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary transition-colors"
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          )}
        </div>
        {error && (
          <p id={`${inputId}-message`} className="mt-1 type-small text-danger">
            {error}
          </p>
        )}
        {helper && !error && (
          <p id={`${inputId}-message`} className="mt-1 type-small text-text-muted">
            {helper}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
