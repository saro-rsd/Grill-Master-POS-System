import { useState } from "react";
import type { FormEvent } from "react";
import type { Category, Product } from "../../types/Product";

export type ProductData = Omit<Product, "id">;

interface ProductFormProps {
  initial?: Product;
  onSave: (data: ProductData) => void;
  onCancel: () => void;
}

const categories: Category[] = ["burger", "fries", "pizza", "drink"];

const inputClass =
  "w-full rounded-lg border border-line bg-card px-3 py-2 outline-none transition placeholder:text-gray-500 focus:border-gold focus:ring-2 focus:ring-gold/30";

export default function ProductForm({
  initial,
  onSave,
  onCancel,
}: ProductFormProps) {
  const [name, setName] = useState(initial?.name ?? "");
  const [category, setCategory] = useState<Category>(
    initial?.category ?? "burger",
  );
  const [price, setPrice] = useState(initial ? String(initial.price) : "");
  const [stock, setStock] = useState(initial ? String(initial.stock) : "");
  const [image, setImage] = useState(initial?.image ?? "/images/logo.png");
  const [available, setAvailable] = useState(initial?.available ?? true);
  const [error, setError] = useState("");

  const validate = (): string => {
    const priceNumber = Number(price);
    const stockNumber = Number(stock);

    if (name.trim().length < 3) return "Name must be at least 3 characters";
    if (!priceNumber || priceNumber <= 0) return "Price must be more than 0";
    if (stock === "" || !Number.isInteger(stockNumber) || stockNumber < 0)
      return "Stock must be a whole number (0 or more)";
    if (!image.trim()) return "Image path is required";
    return "";
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = validate();
    setError(message);
    if (message) return;

    onSave({
      name: name.trim(),
      category,
      price: Number(price),
      stock: Number(stock),
      image: image.trim(),
      available,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1">
        <label htmlFor="p-name" className="text-gray-400">
          Name
        </label>
        <input
          id="p-name"
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <label htmlFor="p-category" className="text-gray-400">
            Category
          </label>
          <select
            id="p-category"
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className={`${inputClass} capitalize`}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label htmlFor="p-price" className="text-gray-400">
            Price (Rs.)
          </label>
          <input
            id="p-price"
            type="number"
            min={0}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <label htmlFor="p-stock" className="text-gray-400">
            Stock
          </label>
          <input
            id="p-stock"
            type="number"
            min={0}
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className={inputClass}
          />
        </div>

        <label className="mt-7 flex items-center gap-2">
          <input
            type="checkbox"
            checked={available}
            onChange={(e) => setAvailable(e.target.checked)}
            className="h-4 w-4 accent-gold"
          />
          Available for sale
        </label>
      </div>

      <div className="space-y-1">
        <label htmlFor="p-image" className="text-gray-400">
          Image path
        </label>
        <input
          id="p-image"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="/images/my-product.png"
          className={inputClass}
        />
        <p className="text-xs text-gray-500">
          Put the picture inside the public/images folder first.
        </p>
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 rounded-lg border border-line py-3 font-display text-lg font-semibold transition-colors hover:bg-raised"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 rounded-lg bg-gold py-3 font-display text-lg font-semibold text-black transition hover:bg-gold-dark"
        >
          {initial ? "Save changes" : "Add product"}
        </button>
      </div>
    </form>
  );
}
