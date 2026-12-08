import { type ReactNode } from "react";

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export const EmptyState = ({
  icon,
  title,
  description,
  action,
}: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
    <div className="w-16 h-16 bg-surface-muted rounded-card flex items-center justify-center border border-border text-text-muted">
      {icon}
    </div>
    <div>
      <h3 className="type-h3 text-text">{title}</h3>
      {description && (
        <p className="type-small text-text-muted max-w-xs">{description}</p>
      )}
    </div>
    {action}
  </div>
);
