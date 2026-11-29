import ReportsView from "../../features/reports/ReportsView";
import { useAuth } from "../../hooks/useAuth";
import { useOrders } from "../../hooks/useOrders";

export default function MyReports() {
  const { user } = useAuth();
  const { orders } = useOrders();

  const myOrders = orders.filter((order) => order.cashierID === user?.id);

  return <ReportsView title="My Reports" orders={myOrders} />;
}
