import { Pencil, Trash2 } from "lucide-react";
import type { Product } from "../../types/Product";
import { useSettings } from "../../hooks/useSettings";
import { formatPrice } from "../../util/currency";

interface ProductTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  onToggle: (product: Product) => void;
}

export default function ProductTable({
  products,
  onEdit,
  onDelete,
  onToggle,
}: ProductTableProps) {
  const { settings } = useSettings();
  if (products.length === 0) {
    return (
      <div className="rounded-xl border border-line bg-card p-10 text-center text-gray-400">
        No products found
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-card">
      <table className="w-full text-left text-sm">
        <thead className="text-gray-400">
          <tr className="border-b border-line">
            <th className="px-4 py-3 font-medium">Product</th>
            <th className="px-4 py-3 font-medium">Category</th>
            <th className="px-4 py-3 font-medium">Price</th>
            <th className="px-4 py-3 font-medium">Stock</th>
            <th className="px-4 py-3 font-medium">Available</th>
            <th className="px-4 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const lowStock = product.stock <= settings.lowStockLimit;

            return (
              <tr
                key={product.id}
                className="border-b border-line/60 last:border-0"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={product.image}
                      alt=""
                      className="h-12 w-12 shrink-0 rounded-lg object-cover"
                    />
                    <span className="font-semibold">{product.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 capitalize">{product.category}</td>
                <td className="whitespace-nowrap px-4 py-3">
                  {formatPrice(product.price)}
                </td>
                <td
                  className={`px-4 py-3 font-semibold ${
                    lowStock ? "text-amber-400" : ""
                  }`}
                >
                  {product.stock}
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => onToggle(product)}
                    aria-pressed={product.available}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      product.available
                        ? "bg-green-500/15 text-green-400 hover:bg-green-500/25"
                        : "bg-red-500/15 text-red-400 hover:bg-red-500/25"
                    }`}
                  >
                    {product.available ? "Available" : "Hidden"}
                  </button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => onEdit(product)}
                      aria-label={`Edit ${product.name}`}
                      className="rounded-lg border border-line p-2 transition-colors hover:border-gold hover:text-gold"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => onDelete(product)}
                      aria-label={`Delete ${product.name}`}
                      className="rounded-lg border border-line p-2 text-red-400 transition-colors hover:border-red-500 hover:bg-red-500/10"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
