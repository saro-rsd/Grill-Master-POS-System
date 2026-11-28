import type { User } from "../../types/User";
import type { Order, OrderStatus } from "../../types/Order";
import { isSameDay } from "../../util/dateUtil";

export type StatusFilter = OrderStatus | "all";
export type DateRange = "today" | "7d" | "all";

export interface OrderFilter {
  search: string;
  status: StatusFilter;
  range: DateRange;
}

export function getUserName(users: User[], id: string | undefined): string {
  return users.find((user) => user.id === id)?.name ?? "-";
}

export function inRange(iso: string, range: DateRange, now: Date): boolean {
  if (range === "all") return true;
  if (range === "today") return isSameDay(iso, now);

  const from = new Date(now);
  from.setDate(now.getDate() - 6);
  from.setHours(0, 0, 0, 0);
  return new Date(iso) >= from;
}

function matchesSearch(order: Order, search: string, users: User[]): boolean {
  const token = search.replace("#", "");

  return (
    String(order.token) === token ||
    order.id.toLowerCase().includes(search) ||
    getUserName(users, order.cashierID).toLowerCase().includes(search) ||
    order.items.some((item) => item.name.toLowerCase().includes(search))
  );
}

export function filterOrders(
  orders: Order[],
  filter: OrderFilter,
  users: User[],
  now = new Date(),
): Order[] {
  const search = filter.search.trim().toLowerCase();

  return orders
    .filter(
      (order) => filter.status === "all" || order.status === filter.status,
    )
    .filter((order) => inRange(order.date, filter.range, now))
    .filter((order) => !search || matchesSearch(order, search, users))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function summarize(orders: Order[]) {
  const completed = orders.filter((order) => order.status === "completed");

  return {
    count: orders.length,
    completedCount: completed.length,
    sales: completed.reduce((sum, order) => sum + order.total, 0),
  };
}
