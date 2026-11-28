import { useState } from "react";
import type { FormEvent } from "react";
import { Banknote, CreditCard } from "lucide-react";
import Modal from "../../components/Modal";
import type { PaymentMethod } from "../../types/Order";
import { formatPrice } from "../../util/currency";

interface CheckProps {
  total: number;
  onClose: () => void;
  onConfirm: (method: PaymentMethod, received: number) => void;
}

export default function Checkout({ total, onClose, onConfirm }: CheckProps) {
  const [method, setMethod] = useState<PaymentMethod>("cash");
  const [received, setReceived] = useState("");

  const isCash = method === "cash";
  const receivedAmount = Number(received);
  const balance = receivedAmount - total;
  const canConfirm = !isCash || receivedAmount >= total;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canConfirm) return;
    onConfirm(method, isCash ? receivedAmount : total);
  };

  return (
    <Modal isOpen onClose={onClose} title="Checkout">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex items-center justify-between">
          <span className="text-gray-400">Total</span>
          <span className="font-display text-3xl font-bold text-gold">
            {formatPrice(total)}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            aria-pressed={isCash}
            onClick={() => setMethod("cash")}
            className={`flex items-center justify-center gap-2 rounded-lg border py-3 font-display text-lg font-semibold transition-colors ${
              isCash
                ? "border-gold bg-gold text-black"
                : "border-line bg-raised hover:border-gold"
            }`}
          >
            <Banknote size={20} />
            Cash
          </button>

          <button
            type="button"
            aria-pressed={!isCash}
            onClick={() => setMethod("card")}
            className={`flex items-center justify-center gap-2 rounded-lg border py-3 font-display text-lg font-semibold transition-colors ${
              !isCash
                ? "border-gold bg-gold text-black"
                : "border-line bg-raised hover:border-gold"
            }`}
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
              className="w-full rounded-lg border border-line bg-card px-4 py-3 font-display text-2xl text-white outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
            />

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
