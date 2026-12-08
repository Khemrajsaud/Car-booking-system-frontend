import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionProps {
  children: ReactNode;
  className?: string;
  padding?: "mobile" | "md" | "lg";
}

export const Section = ({
  children,
  className,
  padding = "lg",
}: SectionProps) => {
  const pad = padding === "mobile" ? "py-12" : padding === "md" ? "py-16" : "py-24";
  return (
    <section className={cn(pad, className)}>{children}</section>
  );
};
