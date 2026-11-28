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

export default function AdminDashboard() {
  const { orders } = useOrders();
  const { products } = useProducts();

  const stats = getDashboardStats(orders, products);

  