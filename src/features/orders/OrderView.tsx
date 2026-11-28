import { useState } from "react";
import type { Order } from "../../types/Order";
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
  const [filter, setFilter] = useState<OrderFilter>({
    search: "",
    status: "all",
    range: defaultRange,
  });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const filtered = filterOrders(orders, filter);
  const summary = summarize(filtered);
  const selected = orders.find((order) => order.id === selectedId);

  const changeFilter = (next: OrderFilter) => {
    setFilter(next);
    setLimit(PAGE_SIZE);
  };
