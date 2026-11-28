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

  return (
    <Panel
      title="Recent Orders"
      icon={Receipt}
      action={viewAll}
      className={className}
    >
      {recent.length === 0 ? (
        <p className="text-gray-400">No orders yet</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-gray-400">
              <tr className="border-b border-line">
                <th className="pb-2 font-medium">Token</th>
                <th className="pb-2 font-medium">Items</th>
                <th className="pb-2 font-medium">Type</th>
                <th className="pb-2 font-medium">Total</th>
                <th className="pb-2 font-medium">Time</th>
                <th className="pb-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-line/60 last:border-0"
                >
                  <td className="py-3 font-display text-lg font-semibold">
                    #{order.token}
                  </td>
                  <td className="max-w-52 truncate py-3 pr-3">
                    {order.items
                      .map((item) => `${item.quantity_number}× ${item.name}`)
                      .join(", ")}
                  </td>
                  <td className="py-3 pr-3">
                    {ORDER_TYPE_LABELS[order.orderType]}
                  </td>
                  <td className="py-3 pr-3 font-semibold text-gold">
                    {formatPrice(order.total)}
                  </td>
                  <td className="py-3 pr-3 whitespace-nowrap text-gray-400">
                    {formatOrderTime(order.date)}
                  </td>
                  <td className="py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusStyle[order.status]}`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}
