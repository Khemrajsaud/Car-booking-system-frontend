import { cn } from "@/lib/cn";

interface SkeletonProps {
  className?: string;
}

export const Skeleton = ({ className }: SkeletonProps) => (
  <div
    className={cn(
      "animate-pulse bg-surface-muted rounded-control",
      className
    )}
    aria-hidden="true"
  />
);
