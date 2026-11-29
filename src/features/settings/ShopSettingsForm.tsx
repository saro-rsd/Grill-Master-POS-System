import { useState } from "react";
import type { FormEvent } from "react";
import { Store } from "lucide-react";
import { useSettings } from "../../hooks/useSettings";
import Panel from "../dashboard/Panel";

const inputClass =
  "w-full rounded-lg border border-line bg-raised px-3 py-2 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30";

export default function ShopSettingsForm() {
  const { settings, updateSettings } = useSettings();

  const [shopName, setShopName] = useState(settings.shopName);
  const [lowStock, setLowStock] = useState(String(settings.lowStockLimit));
  const [maxDiscount, setMaxDiscount] = useState(
    String(settings.maxDiscountPercent),
  );
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const validate = (): string => {
    const stock = Number(lowStock);
    const discount = Number(maxDiscount);

    if (shopName.trim().length < 2) return "Shop name is too short";
    if (lowStock === "" || !Number.isInteger(stock) || stock < 0 || stock > 100)
      return "Low stock limit must be a whole number from 0 to 100";
    if (
      maxDiscount === "" ||
      !Number.isInteger(discount) ||
      discount < 0 ||
      discount > 100
    )
      return "Max discount must be a whole number from 0 to 100";
    return "";
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = validate();
    setError(message);
    setSaved(false);
    if (message) return;

    updateSettings({
      shopName: shopName.trim(),
      lowStockLimit: Number(lowStock),
      maxDiscountPercent: Number(maxDiscount),
    });
    setSaved(true);
  };

  const change = (setter: (value: string) => void) => (value: string) => {
    setter(value);
    setSaved(false);
  };

  return (
    <Panel title="Shop Settings" icon={Store}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label htmlFor="shop-name" className="text-gray-400">
            Shop name (shown on receipts)
          </label>
          <input
            id="shop-name"
            value={shopName}
            onChange={(e) => change(setShopName)(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor="low-stock" className="text-gray-400">
              Low stock limit
            </label>
            <input
              id="low-stock"
              type="number"
              min={0}
              value={lowStock}
              onChange={(e) => change(setLowStock)(e.target.value)}
              className={inputClass}
            />
            <p className="text-xs text-gray-500">
              Items with this much stock or less show as low stock.
            </p>
          </div>

          <div className="space-y-1">
            <label htmlFor="max-discount" className="text-gray-400">
              Max discount (%)
            </label>
            <input
              id="max-discount"
              type="number"
              min={0}
              max={100}
              value={maxDiscount}
              onChange={(e) => change(setMaxDiscount)(e.target.value)}
              className={inputClass}
            />
            <p className="text-xs text-gray-500">
              Cashiers can't give more discount than this.
            </p>
          </div>
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}
        {saved && <p className="text-sm text-green-400">Settings saved</p>}

        <button
          type="submit"
          className="rounded-lg bg-gold px-6 py-2.5 font-semibold text-black transition hover:bg-gold-dark"
        >
          Save settings
        </button>
      </form>
    </Panel>
  );
}
