import OrdersView from "../../features/orders/OrderView";
import { useOrders } from "../../hooks/useOrders";

export default function OrderManagement() {
  const { orders } = useOrders();

  return (
    <OrdersView
      title="All Orders"
      orders={orders}
      canCancel
      defaultRange="all"
    />
  );
}
