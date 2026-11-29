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

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-bold tracking-wide">
          Menu Management
        </h1>
        <button
          onClick={() => setAdding(true)}
          className="flex items-center gap-2 rounded-lg bg-gold px-5 py-2.5 font-semibold text-black transition hover:bg-gold-dark"
        >
          <Plus size={18} />
          Add product
        </button>
      </div>

      <CategoryTabs selected={category} onSelect={setCategory} />

      <div className="relative">
        <Search
          size={18}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
        />
        <input
          type="text"
          aria-label="Search products"
          placeholder="Search products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-line bg-card py-2.5 pl-10 pr-3 outline-none transition placeholder:text-gray-500 focus:border-gold focus:ring-2 focus:ring-gold/30"
        />
      </div>

      <ProductTable
        products={visible}
        onEdit={setEditing}
        onDelete={handleDelete}
        onToggle={(p) => updateProduct(p.id, { available: !p.available })}
      />

      {adding && (
        <Modal isOpen onClose={() => setAdding(false)} title="Add product">
          <ProductForm onSave={handleAdd} onCancel={() => setAdding(false)} />
        </Modal>
      )}

      {editing && (
        <Modal isOpen onClose={() => setEditing(null)} title="Edit product">
          <ProductForm
            key={editing.id}
            initial={editing}
            onSave={handleEdit}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}
    </div>
  );
}
