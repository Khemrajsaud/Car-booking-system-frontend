import { Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

interface SpinnerProps {
  size?: number;
  className?: string;
}

export const Spinner = ({ size = 28, className }: SpinnerProps) => (
  <Loader2
    size={size}
    className={cn("animate-spin text-primary", className)}
    aria-hidden="true"
  />
);
