import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

type TextVariant = "body" | "small" | "muted";

interface TextProps {
  children: ReactNode;
  variant?: TextVariant;
  className?: string;
}

export const Text = ({
  children,
  variant = "body",
  className,
}: TextProps) => {
  const typeClass =
    variant === "small" ? "type-small" : variant === "muted" ? "type-small" : "type-body";
  return (
    <p className={cn(
      typeClass,
      variant === "muted" ? "text-text-muted" : "text-text",
      className
    )}>
      {children}
    </p>
  );
};
