import { Banknote, ClipboardList, Clock, TriangleAlert } from "lucide-react";
import LowStockList from "../../features/dashboard/LowStockList";
import RecentOrders from "../../features/dashboard/RecentOrders";
import SalesChart from "../../features/dashboard/SalesChart";
import StatCard from "../../features/dashboard/StatCard";
import TopSellingProducts from "../../features/dashboard/TopSellingProducts";
import { getDashboardStats } from "../../features/dashboard/dashboardUtils";
import { useOrders } from "../../hooks/useOrders";
import { useProducts } from "../../hooks/useProducts";
import { formatPrice } from "../../util/currency";
import { useSettings } from "../../hooks/useSettings";

export default function AdminDashboard() {
  const { orders } = useOrders();
  const { products } = useProducts();
  const { settings } = useSettings();

  const stats = getDashboardStats(orders, products, settings.lowStockLimit);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Today's Sales"
          value={formatPrice(stats.salesToday)}
          icon={Banknote}
          trend={stats.salesTrend}
        />
        <StatCard
          label="Today's Orders"
          value={String(stats.ordersToday)}
          icon={ClipboardList}
          trend={stats.ordersTrend}
        />
        <StatCard
          label="Active Orders"
          value={String(stats.activeOrders)}
          icon={Clock}
        />
        <StatCard
          label="Low Stock Items"
          value={String(stats.lowStockCount)}
          icon={TriangleAlert}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <SalesChart orders={orders} className="lg:col-span-2" />
        <TopSellingProducts orders={orders} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <RecentOrders orders={orders} className="lg:col-span-2" />
        <LowStockList products={products} />
      </div>
    </div>
  );
}
