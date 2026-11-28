import { Link } from "react-router-dom";
import { ArrowRight, Receipt } from "lucide-react";
import type { Order, OrderStatus } from "../../types/Order";
import { ORDER_TYPE_LABELS } from "../../util/constants";
import { formatPrice } from "../../util/currency";
import { formatOrderTime } from "../../util/dateUtils";
import Panel from "./Panel";

interface RecentOrdersProps {
  orders: Order[];
  className?: string;
}

const statusStyle: Record<OrderStatus, string> = {
  completed: "bg-green-500/15 text-green-400",
  pending: "bg-amber-500/15 text-amber-400",
  canceled: "bg-red-500/15 text-red-400",
};

export default function RecentOrders({ orders, className }: RecentOrdersProps) {
  const recent = [...orders]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 6);

  const viewAll = (
    <Link
      to="/admin/orders"
      className="flex items-center gap-1 text-sm font-semibold text-gold hover:underline"
    >
      View all
      <ArrowRight size={16} />
    </Link>
  );

  