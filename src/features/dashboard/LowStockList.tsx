import { TriangleAlert } from "lucide-react";
import type { Product } from "../../types/Product";
import { getLowStock } from "./dashboardUtils";
import Panel from "./Panel";

interface LowStockListProps {
  products: Product[];
}

