import { useState } from "react";
import type { Order } from "../../types/Order";
import { useUsers } from "../../hooks/useUsers";
import { formatPrice } from "../../util/currency";
import OrderDetails from "./OrderDetails";
import OrderFilters from "./OrderFilters";
import OrderTable from "./OrderTable";
import { filterOrders, summarize } from "./orderUtils";
import type { DateRange, OrderFilter } from "./orderUtils";

interface OrdersViewProps {
  title: string;
  orders: Order[];
  canCancel: boolean;
  defaultRange: DateRange;
}

const PAGE_SIZE = 20;

export default function OrdersView({
  title,
  orders,
  canCancel,
  defaultRange,
}: OrdersViewProps) {
  const { users } = useUsers();
  const [filter, setFilter] = useState<OrderFilter>({
    search: "",
    status: "all",
    range: defaultRange,
  });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const filtered = filterOrders(orders, filter, users);
  const summary = summarize(filtered);
  const selected = orders.find((order) => order.id === selectedId);

  const changeFilter = (next: OrderFilter) => {
    setFilter(next);
    setLimit(PAGE_SIZE);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-3xl font-bold tracking-wide">
          {title}
        </h1>
        <p className="text-gray-400">
          {summary.count} orders · {summary.completedCount} completed ·{" "}
          <span className="font-semibold text-gold">
            {formatPrice(summary.sales)}
          </span>
        </p>
      </div>

      <OrderFilters filter={filter} onChange={changeFilter} />

      <OrderTable
        orders={filtered.slice(0, limit)}
        onSelect={(order) => setSelectedId(order.id)}
      />

      {filtered.length > limit && (
        <button
          onClick={() => setLimit((prev) => prev + PAGE_SIZE)}
          className="mx-auto block rounded-lg border border-line px-6 py-2 font-semibold transition-colors hover:bg-raised"
        >
          Show more ({filtered.length - limit} more)
        </button>
      )}

      {selected && (
        <OrderDetails
          key={selected.id}
          order={selected}
          canCancel={canCancel}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  );
}
