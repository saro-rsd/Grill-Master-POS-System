import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface PanelProps {
  title: string;
  icon: LucideIcon;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}

export default function Panel({
  title,
  icon: Icon,
  action,
  className = "",
  children,
}: PanelProps) {
  return (
    <section
      className={`rounded-xl border border-line bg-card p-5 ${className}`}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-display text-xl font-semibold tracking-wide">
          <Icon size={20} className="text-gold" />
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}
