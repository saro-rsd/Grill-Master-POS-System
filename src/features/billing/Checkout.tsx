import { useState } from "react";
import type { FormEvent } from "react";
import {
  Banknote,
  CreditCard,
  Bike,
  ShoppingBag,
  Utensils,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import Modal from "../../components/Modal";
import type {
  CheckoutResult,
  PaymentMethod,
  OrderType,
} from "../../types/Order";

import { formatPrice } from "../../util/currency";
import { ORDER_TYPE_LABELS, QUICK_CASH_NOTES } from "../../util/constants";

import { calculateDiscount } from "./billingUtils";
import type { DiscountMode } from "./billingUtils";
import { useSettings } from "../../hooks/useSettings";

interface CheckProps {
  subtotal: number;
  onClose: () => void;
  onConfirm: (result: CheckoutResult) => void;
}

const orderTypes: { value: OrderType; icon: LucideIcon }[] = [
  { value: "dine-in", icon: Utensils },
  { value: "takeaway", icon: ShoppingBag },
  { value: "delivery", icon: Bike },
];

const choiceClass = (active: boolean) =>
  `flex items-center justify-center gap-2 rounded-lg border py-3 font-display text-lg font-semibold transition-colors ${
    active
      ? "border-gold bg-gold text-black"
      : "border-line bg-raised hover:border-gold"
  }`;

const inputClass =
  "w-full rounded-lg border border-line bg-card px-4 py-3 font-display text-2xl text-white outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30";

const quickClass =
  "rounded-lg border border-line bg-raised py-2 font-display text-lg font-semibold transition-colors hover:border-gold hover:text-gold active:scale-95";

export default function Checkout({ subtotal, onClose, onConfirm }: CheckProps) {
  const { settings } = useSettings();
  const maxPercent = settings.maxDiscountPercent;
  const [orderType, setOrderType] = useState<OrderType>("dine-in");
  const [method, setMethod] = useState<PaymentMethod>("cash");
  const [discountMode, setDiscountMode] = useState<DiscountMode>("percent");
  const [discountInput, setDiscountInput] = useState("");
  const [received, setReceived] = useState("");

  const { amount: discount, limited } = calculateDiscount(
    subtotal,
    discountMode,
    Number(discountInput),
    maxPercent,
  );

  const maxDiscount = Math.round((subtotal * maxPercent) / 100);

  const total = subtotal - discount;
  const isCash = method === "cash";
  const receivedAmount = Number(received);
  const balance = receivedAmount - total;
  const canConfirm = !isCash || receivedAmount >= total;

  const switchDiscountMode = (mode: DiscountMode) => {
    setDiscountMode(mode);
    setDiscountInput("");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canConfirm) return;
    onConfirm({
      method,
      received: isCash ? receivedAmount : total,
      orderType,
      discount,
    });
  };

  return (
    <Modal isOpen onClose={onClose} title="Checkout">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-3 gap-3">
          {orderTypes.map(({ value, icon: Icon }) => (
            <button
              key={value}
              type="button"
              aria-pressed={orderType === value}
              onClick={() => setOrderType(value)}
              className={choiceClass(orderType === value)}
            >
              <Icon size={18} />
              {ORDER_TYPE_LABELS[value]}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="discount" className="text-gray-400">
              Discount
            </label>
            <div className="inline-flex overflow-hidden rounded-lg border border-line">
              {(["percent", "fixed"] as DiscountMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => switchDiscountMode(mode)}
                  className={`px-4 py-1 font-display text-lg font-semibold transition-colors ${
                    discountMode === mode
                      ? "bg-gold text-black"
                      : "hover:bg-raised"
                  }`}
                >
                  {mode === "percent" ? "%" : "Rs."}
                </button>
              ))}
            </div>
          </div>

          <input
            id="discount"
            type="number"
            min={0}
            inputMode="numeric"
            value={discountInput}
            onChange={(e) => setDiscountInput(e.target.value)}
            placeholder="0"
            className={inputClass}
          />

          {limited && (
            <p className="text-sm text-amber-400">
              Maximum discount is {maxPercent}% (
              {formatPrice(maxDiscount)})
            </p>
          )}
        </div>

        <div className="space-y-1 border-t border-line pt-4">
          <div className="flex items-center justify-between text-gray-400">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between text-gray-400">
            <span>Discount</span>
            <span>- {formatPrice(discount)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-lg">Total</span>
            <span className="font-display text-3xl font-bold text-gold">
              {formatPrice(total)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            aria-pressed={isCash}
            onClick={() => setMethod("cash")}
            className={choiceClass(isCash)}
          >
            <Banknote size={20} />
            Cash
          </button>

          <button
            type="button"
            aria-pressed={!isCash}
            onClick={() => setMethod("card")}
            className={choiceClass(!isCash)}
          >
            <CreditCard size={20} />
            Card
          </button>
        </div>

        {isCash && (
          <div className="space-y-2">
            <label htmlFor="received" className="text-gray-400">
              Cash received
            </label>
            <input
              id="received"
              type="number"
              min={0}
              inputMode="numeric"
              autoFocus
              value={received}
              onChange={(e) => setReceived(e.target.value)}
              placeholder="0"
              className={inputClass}
            />

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setReceived(String(total))}
                className={quickClass}
              >
                Exact
              </button>
              {QUICK_CASH_NOTES.map((note) => (
                <button
                  key={note}
                  type="button"
                  onClick={() => setReceived(String(receivedAmount + note))}
                  className={quickClass}
                >
                  + {note.toLocaleString("en-US")}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setReceived("")}
                className={quickClass}
              >
                Clear
              </button>
            </div>

            {received !== "" && (
              <p
                className={`font-display text-xl font-semibold ${
                  balance >= 0 ? "text-green-400" : "text-red-400"
                }`}
              >
                {balance >= 0
                  ? `Change: ${formatPrice(balance)}`
                  : `${formatPrice(-balance)} more needed`}
              </p>
            )}
          </div>
        )}

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-lg border border-line py-3 font-display text-lg font-semibold transition-colors hover:bg-raised"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!canConfirm}
            className="flex-2 rounded-lg bg-gold py-3 font-display text-lg font-semibold text-black transition hover:bg-gold-dark disabled:opacity-40"
          >
            Confirm payment
          </button>
        </div>
      </form>
    </Modal>
  );
}
