import { type ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export const Modal = ({ open, onClose, title, children }: ModalProps) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-image-scrim/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="w-full max-w-md bg-surface rounded-card p-6 shadow-pop border border-border"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 id="modal-title" className="type-h3 text-text">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-control hover:bg-surface-muted text-text-muted transition-colors"
            aria-label="Close dialog"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};
