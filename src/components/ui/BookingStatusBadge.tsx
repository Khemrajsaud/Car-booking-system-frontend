import type { ReactNode } from "react";
import { Clock, CheckCircle2, XCircle } from "lucide-react";
import { Badge } from "./Badge";
import type { BookingStatus } from "@/types";

const STATUS_MAP: Record<BookingStatus, { tone: "success" | "warning" | "danger" | "primary" | "neutral"; icon: ReactNode }> = {
  pending:   { tone: "warning", icon: <Clock size={12} /> },
  confirmed: { tone: "primary", icon: <CheckCircle2 size={12} /> },
  completed: { tone: "success", icon: <CheckCircle2 size={12} /> },
  cancelled: { tone: "danger",  icon: <XCircle size={12} /> },
};

interface BookingStatusBadgeProps {
  status: BookingStatus | string;
}

export const BookingStatusBadge = ({ status }: BookingStatusBadgeProps) => {
  const key = (status?.toLowerCase() ?? "pending") as BookingStatus;
  const { tone, icon } = STATUS_MAP[key] ?? STATUS_MAP.pending;
  return (
    <Badge tone={tone as "success" | "warning" | "danger" | "neutral"} icon={icon}>
      {key.charAt(0).toUpperCase() + key.slice(1)}
    </Badge>
  );
};
