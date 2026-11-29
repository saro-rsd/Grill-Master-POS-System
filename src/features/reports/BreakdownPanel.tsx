import type { LucideIcon } from "lucide-react";
import { formatPrice } from "../../util/currency";
import Panel from "../dashboard/Panel";
import type { Breakdown } from "./reportUtils";

interface BreakdownPanelProps {
  title: string;
  icon: LucideIcon;
  rows: Breakdown[];
  getLabel: (key: string) => string;
}

export default function BreakdownPanel({
  title,
  icon,
  rows,
  getLabel,
}: BreakdownPanelProps) {
  const max = rows[0]?.total ?? 1;

  return (
    <Panel title={title} icon={icon}>
      {rows.length === 0 ? (
        <p className="text-gray-400">No sales in this period</p>
      ) : (
        <ul className="space-y-4">
          {rows.map((row) => (
            <li key={row.key}>
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="truncate font-semibold">
                  {getLabel(row.key)}
                </span>
                <span className="shrink-0 text-gray-400">
                  {row.count} {row.count === 1 ? "order" : "orders"} ·{" "}
                  <span className="font-semibold text-gold">
                    {formatPrice(row.total)}
                  </span>
                </span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-raised">
                <div
                  className="h-full rounded-full bg-gold"
                  style={{ width: `${(row.total / max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
