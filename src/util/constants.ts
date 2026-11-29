import type { OrderType } from "../types/Order";

export const DEFAULT_PASSWORD = "1234";

export const LOW_STOCK_LIMIT = 5;

export const MAX_DISCOUNT_PERCENT = 20;

export const QUICK_CASH_NOTES = [500, 1000, 2000, 5000];

export const ORDER_TYPE_LABELS: Record<OrderType, string> = {
  "dine-in": "Dine-in",
  takeaway: "Takeaway",
  delivery: "Delivery",
};
