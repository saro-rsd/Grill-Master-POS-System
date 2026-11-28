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