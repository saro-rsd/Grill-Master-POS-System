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