import Link from "next/link";
import { Plus, ArrowRight } from "lucide-react";

interface ActionButtonProps {
  href: string;
  label: string;
  variant?: "dark" | "light";
  className?: string;
}

export default function ActionButton({
  href,
  label,
  variant = "dark",
  className = "",
}: ActionButtonProps) {
  return (
    <Link
      href={href}
      className={`action-btn ${
        variant === "light" ? "action-btn-light" : ""
      } ${className}`}
    >
      <span className="btn-text-wrap">
        <span className="btn-text-primary">{label}</span>
        <span className="btn-text-secondary" aria-hidden="true">
          {label}
        </span>
      </span>
      <span className="btn-icon-wrap" aria-hidden="true">
        <Plus className="btn-icon-1 w-3.5 h-3.5 stroke-[1.75]" />
        <ArrowRight className="btn-icon-2 w-3.5 h-3.5 stroke-[1.75]" />
      </span>
    </Link>
  );
}

