import { Printer } from "lucide-react";
import Modal from "../../components/Modal";
import { users } from "../../data/users";
import type { Order } from "../../types/Order";
import { ORDER_TYPE_LABELS } from "../../util/constants";
import { formatPrice } from "../../util/currency";

interface ReceiptProps {
  order: Order;
  onClose: () => void;
}

export default function Receipt({ order, onClose }: ReceiptProps) {
  const cashier = users.find((u) => u.id === order.cashierID);

  return (
    <Modal isOpen onClose={onClose} title="Payment successful">
      <div
        id="receipt"
        className="rounded-lg bg-white p-5 font-mono text-sm text-black"
      >
        <p className="text-center text-lg font-bold">Grill Master</p>

        <div className="my-3 border-t border-dashed border-black" />

        <div className="text-center">
          <p className="text-xs uppercase tracking-widest">Token</p>
          <p className="text-5xl font-bold">{order.token}</p>
          <p className="mt-1 font-semibold">
            {ORDER_TYPE_LABELS[order.orderType]}
          </p>
        </div>

        <div className="my-3 border-t border-dashed border-black" />

        <div className="space-y-0.5">
          <p>Order: {order.id}</p>
          <p>Date: {new Date(order.date).toLocaleString("en-GB")}</p>
          <p>Cashier: {cashier?.name ?? "-"}</p>
        </div>

        <div className="my-3 border-t border-dashed border-black" />

        <ul className="space-y-1">
          {order.items.map((item) => (
            <li key={item.id} className="flex justify-between gap-3">
              <span>
                {item.quantity_number} x {item.name}
              </span>
              <span className="shrink-0">
                {formatPrice(item.price * item.quantity_number)}
              </span>
            </li>
          ))}
        </ul>

        <div className="my-3 border-t border-dashed border-black" />

        <div className="space-y-0.5">
          {order.discount > 0 && (
            <>
              <p className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatPrice(order.subtotal)}</span>
              </p>
              <p className="flex justify-between">
                <span>Discount</span>
                <span>- {formatPrice(order.discount)}</span>
              </p>
            </>
          )}
          <p className="flex justify-between text-base font-bold">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </p>
          <p className="flex justify-between">
            <span>Paid by</span>
            <span className="capitalize">{order.paymentMethod}</span>
          </p>
          {order.paymentMethod === "cash" && order.received !== undefined && (
            <>
              <p className="flex justify-between">
                <span>Cash received</span>
                <span>{formatPrice(order.received)}</span>
              </p>
              <p className="flex justify-between">
                <span>Change</span>
                <span>{formatPrice(order.received - order.total)}</span>
              </p>
            </>
          )}
        </div>

        <p className="mt-4 text-center">Thank you! Come again.</p>
      </div>

      <div className="mt-4 flex gap-3">
        <button
          onClick={() => window.print()}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gold py-3 font-display text-lg font-semibold text-gold transition-colors hover:bg-gold/10"
        >
          <Printer size={18} />
          Print
        </button>
        <button
          onClick={onClose}
          className="flex-1 rounded-lg bg-gold py-3 font-display text-lg font-semibold text-black transition hover:bg-gold-dark"
        >
          New order
        </button>
      </div>
    </Modal>
  );
}
