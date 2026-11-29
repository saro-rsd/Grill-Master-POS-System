import type { Order } from "../../types/Order";
import { inRange } from "../orders/orderUtils";
import type { DateRange } from "../orders/orderUtils";

export interface Breakdown {
  key: string;
  count: number;
  total: number;
}

function groupBy(orders: Order[], getKey: (order: Order) => string) {
  const groups = new Map<string, Breakdown>();

  orders.forEach((order) => {
    const key = getKey(order);
    const group = groups.get(key) ?? { key, count: 0, total: 0 };

    group.count += 1;
    group.total += order.total;
    groups.set(key, group);
  });

  return [...groups.values()].sort((a, b) => b.total - a.total);
}

export function getReport(orders: Order[], range: DateRange, now = new Date()) {
  const inPeriod = orders.filter((order) => inRange(order.date, range, now));
  const completed = inPeriod.filter((order) => order.status === "completed");
  const canceled = inPeriod.filter((order) => order.status === "canceled");

  const sales = completed.reduce((sum, order) => sum + order.total, 0);

  return {
    completed,
    sales,
    completedCount: completed.length,
    canceledCount: canceled.length,
    canceledValue: canceled.reduce((sum, order) => sum + order.total, 0),
    discounts: completed.reduce((sum, order) => sum + order.discount, 0),
    average: completed.length > 0 ? Math.round(sales / completed.length) : 0,
    byPayment: groupBy(completed, (order) => order.paymentMethod),
    byType: groupBy(completed, (order) => order.orderType),
    byCashier: groupBy(completed, (order) => order.cashierID),
  };
}
