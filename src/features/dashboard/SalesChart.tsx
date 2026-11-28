import { useState } from "react";
import { ChartColumn } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Order } from "../../types/Order";
import { formatPrice } from "../../util/currency";
import { getDailySales } from "./dashboardUtils";
import Panel from "./Panel";

interface SalesChartProps {
  orders: Order[];
  className?: string;
}

const ranges = [7, 30];


export default function SalesChart({ orders, className }: SalesChartProps) {
  const [days, setDays] = useState(7);
  const data = getDailySales(orders, days);

  const rangeButtons = (
    <div className="inline-flex overflow-hidden rounded-lg border border-line">
      {ranges.map((range) => (
        <button
          key={range}
          onClick={() => setDays(range)}
          className={`px-3 py-1 text-sm font-semibold transition-colors ${
            days === range ? "bg-gold text-black" : "hover:bg-raised"
          }`}
        >
          {range} days
        </button>
      ))}
    </div>
  );