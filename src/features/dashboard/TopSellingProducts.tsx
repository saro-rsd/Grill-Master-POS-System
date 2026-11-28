import { Trophy } from "lucide-react";
import type { Order } from "../../types/Order";
import { getTopSelling } from "./dashboardUtils";
import Panel from "./Panel";

interface TopSellingProductsProps {
  orders: Order[];
}

export default function TopSellingProducts({ orders }: TopSellingProductsProps) {
  const top = getTopSelling(orders, 5);
  const max = top[0]?.sold ?? 1;

  return (
    <Panel title="Top Selling Items" icon={Trophy}>
      {top.length === 0 ? (
        <p className="text-gray-400">No sales yet</p>
      ) : (
        <ul className="space-y-4">
          {top.map((product) => (
            <li key={product.id} className="flex items-center gap-3">
              <img
                src={product.image}
                alt={product.name}
                className="h-12 w-12 shrink-0 rounded-lg object-cover"
              />

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-semibold">{product.name}</p>
                  <span className="shrink-0 text-sm text-gray-400">
                    {product.sold} sold
                  </span>
                </div>

                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-raised">
                  <div
                    className="h-full rounded-full bg-gold"
                    style={{ width: `${(product.sold / max) * 100}%` }}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}