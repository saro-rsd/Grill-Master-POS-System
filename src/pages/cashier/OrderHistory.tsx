import OrdersView from "../../features/orders/OrderView";
import { useAuth } from "../../hooks/useAuth";
import { useOrders } from "../../hooks/useOrders";

export default function OrderHistory() {
  const { user } = useAuth();
  const { orders } = useOrders();

  const myOrders = orders.filter((order) => order.cashierID === user?.id);

  return (
    <OrdersView
      title="My Orders"
      orders={myOrders}
      canCancel={false}
      defaultRange="today"
    />
  );
}