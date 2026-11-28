import { users } from "../../data/users";
import type { Order, OrderStatus } from "../../types/Order";
import { isSameDay } from "../../util/dateUtil";

export type StatusFilter = OrderStatus | "all";
export type DateRange = "today" | "7d" | "all";

export interface OrderFilter {
  search: string;
  status: StatusFilter;
  range: DateRange;
}

export function getUserName(id: string | undefined): string {
  return users.find((user) => user.id === id)?.name ?? "-";
}

function inRange(iso: string, range: DateRange, now: Date): boolean {
  if (range === "all") return true;
  if (range === "today") return isSameDay(iso, now);

  const from = new Date(now);
  from.setDate(now.getDate() - 6);
  from.setHours(0, 0, 0, 0);
  return new Date(iso) >= from;
}

function matchesSearch(order: Order, search: string): boolean {
  const token = search.replace("#", "");

  return (
    String(order.token) === token ||
    order.id.toLowerCase().includes(search) ||
    getUserName(order.cashierID).toLowerCase().includes(search) ||
    order.items.some((item) => item.name.toLowerCase().includes(search))
  );
}