import {
  type ButtonHTMLAttributes,
  forwardRef,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  variant?: "primary" | "ghost";
  size?: "sm" | "md";
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, variant = "ghost", size = "md", className, ...props }, ref) => {
    const sizeClass =
      size === "sm" ? "p-1.5" : "p-2";
    const variantClass =
      variant === "primary"
        ? "bg-primary text-on-primary hover:bg-primary-hover"
        : "text-text-muted hover:text-primary hover:bg-surface-muted";
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-control transition-colors",
          sizeClass,
          variantClass,
          className
        )}
        {...props}
      >
        {icon}
      </button>
    );
  }
);

IconButton.displayName = "IconButton";
