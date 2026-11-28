import type { Order } from "../../types/Order";
import type { Product } from "../../types/Product";
import { LOW_STOCK_LIMIT } from "../../util/constants";
import { isSameDay } from "../../util/dateUtil";

export interface DailySales {
  label: string;
  sales: number;
}

export interface TopProduct {
  id: string;
  name: string;
  image: string;
  sold: number;
}