import { Search } from "lucide-react";
import type { DateRange, OrderFilter, StatusFilter } from "./orderUtils";

interface OrderFiltersProps {
  filter: OrderFilter;
  onChange: (filter: OrderFilter) => void;
}

const statuses: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "completed", label: "Completed" },
  { value: "pending", label: "Pending" },
  { value: "canceled", label: "Canceled" },
];

const ranges: { value: DateRange; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "7d", label: "Last 7 days" },
  { value: "all", label: "All time" },
];

const segmentClass = (active: boolean) =>
  `px-4 py-2 text-sm font-semibold transition-colors ${
    active ? "bg-gold text-black" : "hover:bg-raised"
  }`;

export default function OrderFilters({ filter, onChange }: OrderFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative min-w-64 flex-1">
        <Search
          size={18}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
        />
        <input
          type="text"
          aria-label="Search orders"
          placeholder="Search token, order id, item or cashier"
          value={filter.search}
          onChange={(e) => onChange({ ...filter, search: e.target.value })}
          className="w-full rounded-lg border border-line bg-card py-2.5 pl-10 pr-3 outline-none transition placeholder:text-gray-500 focus:border-gold focus:ring-2 focus:ring-gold/30"
        />
      </div>

      <div className="inline-flex overflow-hidden rounded-lg border border-line bg-card">
        {statuses.map((status) => (
          <button
            key={status.value}
            onClick={() => onChange({ ...filter, status: status.value })}
            className={segmentClass(filter.status === status.value)}
          >
            {status.label}
          </button>
        ))}
      </div>

      <div className="inline-flex overflow-hidden rounded-lg border border-line bg-card">
        {ranges.map((range) => (
          <button
            key={range.value}
            onClick={() => onChange({ ...filter, range: range.value })}
            className={segmentClass(filter.range === range.value)}
          >
            {range.label}
          </button>
        ))}
      </div>
    </div>
  );
}
