import type { Order } from "../../types/Order";
import type { Product } from "../../types/Product";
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

export function percentChange(
  current: number,
  previous: number,
): number | null {
  if (previous === 0) return null;
  return Math.round(((current - previous) / previous) * 100);
}

export function getLowStock(
  products: Product[],
  lowStockLimit: number,
): Product[] {
  return products
    .filter((product) => product.stock <= lowStockLimit)
    .sort((a, b) => a.stock - b.stock);
}

export function getDashboardStats(
  orders: Order[],
  products: Product[],
  lowStockLimit: number,
  now = new Date(),
) {
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  const today = completedOn(orders, now);
  const before = completedOn(orders, yesterday);

  const salesToday = today.reduce((sum, order) => sum + order.total, 0);
  const salesBefore = before.reduce((sum, order) => sum + order.total, 0);

  return {
    salesToday,
    ordersToday: today.length,
    salesTrend: percentChange(salesToday, salesBefore),
    ordersTrend: percentChange(today.length, before.length),
    activeOrders: orders.filter((order) => order.status === "pending").length,
    lowStockCount: getLowStock(products, lowStockLimit).length,
  };
}

export function getDailySales(
  orders: Order[],
  days: number,
  now = new Date(),
): DailySales[] {
  const result: DailySales[] = [];

  for (let i = days - 1; i >= 0; i--) {
    const day = new Date(now);
    day.setDate(now.getDate() - i);

    const sales = completedOn(orders, day).reduce(
      (sum, order) => sum + order.total,
      0,
    );

    const label =
      days <= 7
        ? day.toLocaleDateString("en-US", { weekday: "short" })
        : day.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });

    result.push({ label, sales });
  }

  return result;
}

export function getTopSelling(orders: Order[], limit = 5): TopProduct[] {
  const sold = new Map<string, TopProduct>();

  orders
    .filter((order) => order.status === "completed")
    .forEach((order) => {
      order.items.forEach((item) => {
        const existing = sold.get(item.id);

        if (existing) {
          existing.sold += item.quantity_number;
        } else {
          sold.set(item.id, {
            id: item.id,
            name: item.name,
            image: item.image,
            sold: item.quantity_number,
          });
        }
      });
    });

  return [...sold.values()].sort((a, b) => b.sold - a.sold).slice(0, limit);
}
