import { useState } from "react";
import CategoryTabs from "../../components/products/CategoryTabs";
import ProductGrid from "../../components/products/ProductGrid";
import type { CategoryFilter } from "../../types/Product";
import Cart from "../../features/cart/Cart";
import { useCart } from "../../hooks/useCart";
import { useProducts } from "../../hooks/useProducts";

export default function POS() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const { addItem } = useCart();
  const { products } = useProducts();

  const visibleProducts =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <div className="flex h-full gap-4">
      <section className="flex flex-1 flex-col gap-4 overflow-hidden">
        <CategoryTabs selected={category} onSelect={setCategory} />
        <div className="flex-1 overflow-y-auto pr-1">
          <ProductGrid products={visibleProducts} onAdd={addItem} />
        </div>
      </section>

      <Cart />
    </div>
  );
}
