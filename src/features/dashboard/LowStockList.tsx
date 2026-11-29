import { TriangleAlert } from "lucide-react";
import type { Product } from "../../types/Product";
import { getLowStock } from "./dashboardUtils";
import Panel from "./Panel";
import { useSettings } from "../../hooks/useSettings";

interface LowStockListProps {
  products: Product[];
}

export default function LowStockList({ products }: LowStockListProps) {
  const { settings } = useSettings();
  const low = getLowStock(products, settings.lowStockLimit).slice(0, 6);

  return (
    <Panel title="Low Stock" icon={TriangleAlert}>
      {low.length === 0 ? (
        <p className="text-gray-400">All items are well stocked</p>
      ) : (
        <ul className="space-y-3">
          {low.map((product) => (
            <li key={product.id} className="flex items-center gap-3">
              <img
                src={product.image}
                alt={product.name}
                className="h-12 w-12 shrink-0 rounded-lg object-cover"
              />
              <p className="min-w-0 flex-1 truncate text-sm font-semibold">
                {product.name}
              </p>
              <span
                className={`shrink-0 rounded px-2 py-0.5 text-xs font-semibold ${
                  product.stock === 0
                    ? "bg-red-600 text-white"
                    : "bg-amber-500 text-black"
                }`}
              >
                {product.stock === 0 ? "Out of stock" : `Only ${product.stock} left`}
              </span>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}