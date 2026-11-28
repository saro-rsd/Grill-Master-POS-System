import type { Order, OrderStatus } from "../../types/Order";
import { ORDER_TYPE_LABELS } from "../../util/constants";
import { formatPrice } from "../../util/currency";
import { formatOrderTime } from "../../util/dateUtil";
import { getUserName } from "./orderUtils";
import { useUsers } from "../../hooks/useUsers";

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
  const { users } = useUsers();
  if (orders.length === 0) {
    return (
      <div className="rounded-xl border border-line bg-card p-10 text-center text-gray-400">
        No orders found
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-card">
      <table className="w-full text-left text-sm">
        <thead className="text-gray-400">
          <tr className="border-b border-line">
            <th className="px-4 py-3 font-medium">Token</th>
            <th className="px-4 py-3 font-medium">Date</th>
            <th className="px-4 py-3 font-medium">Cashier</th>
            <th className="px-4 py-3 font-medium">Items</th>
            <th className="px-4 py-3 font-medium">Type</th>
            <th className="px-4 py-3 font-medium">Payment</th>
            <th className="px-4 py-3 font-medium">Total</th>
            <th className="px-4 py-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => {
            const itemCount = order.items.reduce(
              (sum, item) => sum + item.quantity_number,
              0,
            );

            return (
              <tr
                key={order.id}
                onClick={() => onSelect(order)}
                className="cursor-pointer border-b border-line/60 transition-colors last:border-0 hover:bg-raised"
              >
                <td className="px-4 py-3 font-display text-lg font-semibold">
                  #{order.token}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-gray-300">
                  {formatOrderTime(order.date)}
                </td>
                <td className="px-4 py-3">
                  {getUserName(users, order.cashierID)}
                </td>
                <td className="px-4 py-3">
                  {itemCount} {itemCount === 1 ? "item" : "items"}
                </td>
                <td className="px-4 py-3">
                  {ORDER_TYPE_LABELS[order.orderType]}
                </td>
                <td className="px-4 py-3 capitalize">{order.paymentMethod}</td>
                <td
                  className={`whitespace-nowrap px-4 py-3 font-semibold ${
                    order.status === "canceled"
                      ? "text-gray-500 line-through"
                      : "text-gold"
                  }`}
                >
                  {formatPrice(order.total)}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusStyle[order.status]}`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
