import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/auth/Login";
import AdminDashboard from "../pages/admin/AdminDashboard";
import MenuManagement from "../pages/admin/MenuManagement";
import OrderManagement from "../pages/admin/OrderManagement";
import SalesReports from "../pages/admin/SalesReports";
import UserManagement from "../pages/admin/UserManagement";
import POS from "../pages/cashier/POS";
import OrderHistory from "../pages/cashier/OrderHistory";
import MyReports from "../pages/cashier/MyReports";
import Unauthorized from "../pages/Unauthorized";
import NotFound from "../pages/NotFound";
import ProtectedRoute from "./ProtectedRoute";
import MainLayout from "../components/layout/MainLayout";
import AdminSettings from "../pages/admin/AdminSettings";
import CashierSettings from "../pages/cashier/CahierSettings";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />

      <Route
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/menu" element={<MenuManagement />} />
        <Route path="/admin/orders" element={<OrderManagement />} />
        <Route path="/admin/reports" element={<SalesReports />} />
        <Route path="/admin/users" element={<UserManagement />} />
        <Route path="/admin/settings" element={<AdminSettings />} />
      </Route>

      <Route
        element={
          <ProtectedRoute allowedRoles={["cashier"]}>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/pos" element={<POS />} />
        <Route path="/pos/orders" element={<OrderHistory />} />
        <Route path="/pos/reports" element={<MyReports />} />
      </Route>

      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="*" element={<NotFound />} />
      <Route path="/pos/settings" element={<CashierSettings />} />
    </Routes>
  );
}
