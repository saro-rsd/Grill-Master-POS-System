import type { Order } from "../../types/Order";
import type { Product } from "../../types/Product";
import { LOW_STOCK_LIMIT } from "../../util/constants";
import { isSameDay } from "../../util/dateUtil";

export interface DailySales {
  label: string;
  sales: number;
}

export interface TopProduct {
  id: string;
  name: string;
  image: string;
  sold: number;
}


function completedOn(orders: Order[], day: Date): Order[] {
  return orders.filter(
    (order) => order.status === "completed" && isSameDay(order.date, day),
  );
}

export function percentChange(current: number, previous: number): number | null {
  if (previous === 0) return null;
  return Math.round(((current - previous) / previous) * 100);
}

