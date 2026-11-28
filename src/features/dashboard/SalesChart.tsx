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

  return (
    <Panel
      title="Sales Overview"
      icon={ChartColumn}
      action={rangeButtons}
      className={className}
    >
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f6b105" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#f6b105" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#2a2f3a"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="label"
              stroke="#6b7280"
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#6b7280"
              tickLine={false}
              axisLine={false}
              width={48}
              tickFormatter={(value: number) =>
                value >= 1000 ? `${value / 1000}k` : String(value)
              }
            />
            <Tooltip
              contentStyle={{
                background: "#0b0e14",
                border: "1px solid #2a2f3a",
                borderRadius: 8,
              }}
              labelStyle={{ color: "#ffffff" }}
              formatter={(value) => [formatPrice(Number(value)), "Sales"]}
            />
            <Area
              type="monotone"
              dataKey="sales"
              stroke="#f6b105"
              strokeWidth={3}
              fill="url(#salesGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}
