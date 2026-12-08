import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

type HeadingLevel = "h1" | "h2" | "h3";

interface HeadingProps {
  children: ReactNode;
  as?: HeadingLevel;
  className?: string;
}

const TYPE_CLASS: Record<HeadingLevel, string> = {
  h1: "type-h1",
  h2: "type-h2",
  h3: "type-h3",
};

export const Heading = ({
  children,
  as = "h1",
  className,
}: HeadingProps) => {
  const Tag: keyof HTMLElementTagNameMap = as;
  return (
    <Tag className={cn(TYPE_CLASS[as], "text-text", className)}>
      {children}
    </Tag>
  );
};
