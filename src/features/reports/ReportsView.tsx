import { useState } from "react";
import {
  Ban,
  Banknote,
  ChartColumn,
  ClipboardList,
  CreditCard,
  Users,
  Utensils,
} from "lucide-react";
import { useUsers } from "../../hooks/useUsers";
import type { Order } from "../../types/Order";
import { ORDER_TYPE_LABELS } from "../../util/constants";
import { formatPrice } from "../../util/currency";
import SalesChart from "../dashboard/SalesChart";
import StatCard from "../dashboard/StatCard";
import TopSellingProducts from "../dashboard/TopSellingProducts";
import type { DateRange } from "../orders/orderUtils";
import { getUserName } from "../orders/orderUtils";
import BreakdownPanel from "./BreakdownPanel";
import { getReport } from "./reportUtils";

interface ReportsViewProps {
  title: string;
  orders: Order[];
  showCashiers?: boolean;
}

const ranges: { value: DateRange; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "7d", label: "Last 7 days" },
  { value: "all", label: "All time" },
];

export default function ReportsView({
  title,
  orders,
  showCashiers = false,
}: ReportsViewProps) {
  const { users } = useUsers();
  const [range, setRange] = useState<DateRange>("7d");

  const report = getReport(orders, range);

  const paymentLabel = (key: string) =>
    key === "cash" ? "Cash" : key === "card" ? "Card" : key;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-bold tracking-wide">
          {title}
        </h1>

        <div className="inline-flex overflow-hidden rounded-lg border border-line bg-card">
          {ranges.map((r) => (
            <button
              key={r.value}
              onClick={() => setRange(r.value)}
              className={`px-4 py-2 text-sm font-semibold transition-colors ${
                range === r.value ? "bg-gold text-black" : "hover:bg-raised"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Sales"
          value={formatPrice(report.sales)}
          icon={Banknote}
        />
        <StatCard
          label="Completed Orders"
          value={String(report.completedCount)}
          icon={ClipboardList}
        />
        <StatCard
          label="Average Order"
          value={formatPrice(report.average)}
          icon={ChartColumn}
        />
        <StatCard
          label={`Canceled (${formatPrice(report.canceledValue)})`}
          value={String(report.canceledCount)}
          icon={Ban}
        />
      </div>

      <p className="text-sm text-gray-400">
        Discounts given in this period:{" "}
        <span className="font-semibold text-white">
          {formatPrice(report.discounts)}
        </span>
      </p>

      <div
        className={`grid gap-4 ${showCashiers ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}
      >
        <BreakdownPanel
          title="By Payment"
          icon={CreditCard}
          rows={report.byPayment}
          getLabel={paymentLabel}
        />
        <BreakdownPanel
          title="By Order Type"
          icon={Utensils}
          rows={report.byType}
          getLabel={(key) =>
            ORDER_TYPE_LABELS[key as keyof typeof ORDER_TYPE_LABELS] ?? key
          }
        />
        {showCashiers && (
          <BreakdownPanel
            title="By Cashier"
            icon={Users}
            rows={report.byCashier}
            getLabel={(key) => getUserName(users, key)}
          />
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* the chart has its own 7 / 30 day switch, so it gets every order */}
        <SalesChart orders={orders} className="lg:col-span-2" />
        <TopSellingProducts orders={report.completed} />
      </div>
    </div>
  );
}
