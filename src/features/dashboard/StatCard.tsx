import { ArrowDown, ArrowUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: number | null;
}

export default function StatCard({
  label,
  value,
  icon: Icon,
  trend,
}: StatCardProps) {
  const hasTrend = trend !== undefined && trend !== null;

  return (
    <div className="flex items-center gap-4 rounded-xl border border-line bg-card p-5">
      <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold">
        <Icon size={28} />
      </div>

      <div className="min-w-0">
        <p className="text-gray-400">{label}</p>
        <p className="font-display text-3xl font-bold leading-tight">{value}</p>

        {hasTrend && (
          <p
            className={`flex items-center gap-1 text-sm font-semibold ${
              trend >= 0 ? "text-green-400" : "text-red-400"
            }`}
          >
            {trend >= 0 ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
            {Math.abs(trend)}%
            <span className="font-normal text-gray-500">vs yesterday</span>
          </p>
        )}
      </div>
    </div>
  );
}
