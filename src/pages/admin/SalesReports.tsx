import ReportsView from "../../features/reports/ReportsView";
import { useOrders } from "../../hooks/useOrders";

export default function SalesReports() {
  const { orders } = useOrders();

  return <ReportsView title="Sales Reports" orders={orders} showCashiers />;
}
