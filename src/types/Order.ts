import type { CartItem } from "./Cart";

export type PaymentMethod = "card" | "cash";
export type OrderStatus = "pending" | "completed" | "canceled";
export type OrderType = "dine-in" | "takeaway" | "delivery";

export interface Order {
  id: string;
  token: number;
  orderType: OrderType;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  paymentMethod: PaymentMethod;
  cashierID: string;
  date: string;
  status: OrderStatus;
  received?: number;
  cancelReason?: string;
  canceledBy?: string;
  canceledAt?: string;
}

export interface CheckoutResult {
  method: PaymentMethod;
  received: number;
  orderType: OrderType;
  discount: number;
}
