import type { Order } from "../../types/Order";

export type DiscountMode = "percent" | "fixed";

export function calculateDiscount(
  subtotal: number,
  mode: DiscountMode,
  value: number,
  maxPercent: number,
): { amount: number; limited: boolean } {
  if (!value || value <= 0) return { amount: 0, limited: false };

  const requested = mode === "percent" ? (subtotal * value) / 100 : value;
  const max = (subtotal * maxPercent) / 100;

  return {
    amount: Math.round(Math.min(requested, max)),
    limited: requested > max,
  };
}

export function getNextToken(orders: Order[], now = new Date()): number {
  const today = now.toDateString();

  const todayTokens = orders
    .filter((order) => new Date(order.date).toDateString() === today)
    .map((order) => order.token);

  return todayTokens.length > 0 ? Math.max(...todayTokens) + 1 : 1;
}
