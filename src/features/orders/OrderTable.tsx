import type { Order, OrderStatus } from "../../types/Order";
import { ORDER_TYPE_LABELS } from "../../util/constants";
import { formatPrice } from "../../util/currency";
import { formatOrderTime } from "../../util/dateUtils";
import { getUserName } from "./orderUtils";

interface OrderTableProps {
  orders: Order[];
  onSelect: (order: Order) => void;
}


const statusStyle: Record<OrderStatus, string> = {
  completed: "bg-green-500/15 text-green-400",
  pending: "bg-amber-500/15 text-amber-400",
  canceled: "bg-red-500/15 text-red-400",
};

export default function OrderTable({ orders, onSelect }: OrderTableProps) {
  if (orders.length === 0) {
    return (
      <div className="rounded-xl border border-line bg-card p-10 text-center text-gray-400">
        No orders found
      </div>
    );
  }