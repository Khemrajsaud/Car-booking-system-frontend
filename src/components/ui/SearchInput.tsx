import { Search } from "lucide-react";
import { cn } from "@/lib/cn";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchInput = ({
  value,
  onChange,
  placeholder = "Search...",
  className,
}: SearchInputProps) => (
  <div className={cn("relative", className)}>
    <Search
      size={16}
      className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
    />
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="pl-10 pr-4 py-3 rounded-control border border-border-strong bg-surface outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm text-text placeholder-text-muted w-64 transition-all"
    />
  </div>
);
