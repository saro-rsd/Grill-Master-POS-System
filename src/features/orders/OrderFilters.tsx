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