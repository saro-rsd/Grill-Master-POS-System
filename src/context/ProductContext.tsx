import { createContext } from "react";
import type { ReactNode } from "react";
import type { Product } from "../types/Product";
import type { CartItem } from "../types/Cart";
import { products as mockProducts } from "../data/products";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface ProductContextType {
  products: Product[];
  reduceStock: (items: CartItem[]) => void;
  restoreStock: (items: CartItem[]) => void;
}

export const ProductContext = createContext<ProductContextType | undefined>(
  undefined,
);

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useLocalStorage<Product[]>(
    "products",
    mockProducts,
  );

  const reduceStock = (items: CartItem[]) =>
    setProducts((prev) =>
      prev.map((product) => {
        const sold = items.find((item) => item.id === product.id);
        if (!sold) return product;
        return {
          ...product,
          stock: Math.max(product.stock - sold.quantity_number, 0),
        };
      }),
    );

  const restoreStock = (items: CartItem[]) =>
    setProducts((prev) =>
      prev.map((product) => {
        const returned = items.find((item) => item.id === product.id);
        if (!returned) return product;
        return {
          ...product,
          stock: product.stock + returned.quantity_number,
        };
      }),
    );

  return (
    <ProductContext.Provider value={{ products, reduceStock, restoreStock }}>
      {children}
    </ProductContext.Provider>
  );
}
