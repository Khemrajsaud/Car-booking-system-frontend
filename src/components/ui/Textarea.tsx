import {
  type TextareaHTMLAttributes,
  forwardRef,
} from "react";
import { cn } from "@/lib/cn";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helper?: string;
  rows?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helper, rows = 3, className, ...props }, ref) => {
    const textareaId = props.id || "textarea";
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={textareaId} className="block type-small font-medium text-text mb-1.5">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          {...props}
          className={cn(
            "w-full bg-surface border border-border-strong rounded-control px-4 py-3 outline-none",
            "focus:border-primary focus:ring-1 focus:ring-primary",
            "text-text placeholder-text-muted transition-all resize-none",
            error ? "border-danger focus:border-danger focus:ring-danger" : "",
            className
          )}
          aria-invalid={error ? true : undefined}
        />
        {error && (
          <p id={`${textareaId}-message`} className="mt-1 type-small text-danger">
            {error}
          </p>
        )}
        {helper && !error && (
          <p id={`${textareaId}-message`} className="mt-1 type-small text-text-muted">
            {helper}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
