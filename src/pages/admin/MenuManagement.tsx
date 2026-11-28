import { useState } from "react";
import { Plus, Search } from "lucide-react";
import CategoryTabs from "../../components/products/CategoryTabs";
import Modal from "../../components/Modal";
import ProductForm from "../../features/menu/ProductForm";
import type { ProductData } from "../../features/menu/ProductForm";
import ProductTable from "../../features/menu/ProductTable";
import { useProducts } from "../../hooks/useProducts";
import type { CategoryFilter, Product } from "../../types/Product";

export default function MenuManagement() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);

  const keyword = search.trim().toLowerCase();

  const visible = products
    .filter((p) => category === "all" || p.category === category)
    .filter((p) => !keyword || p.name.toLowerCase().includes(keyword));

  const handleAdd = (data: ProductData) => {
    addProduct({ id: `p${Date.now()}`, ...data });
    setAdding(false);
  };

  const handleEdit = (data: ProductData) => {
    if (!editing) return;
    updateProduct(editing.id, data);
    setEditing(null);
  };

  const handleDelete = (product: Product) => {
    if (window.confirm(`Delete "${product.name}" from the menu?`)) {
      deleteProduct(product.id);
    }
  };