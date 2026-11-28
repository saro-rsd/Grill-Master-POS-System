import { useState } from "react";
import { Ban, Printer } from "lucide-react";
import Modal from "../../components/Modal";
import ReceiptView from "../billing/ReceiptView";
import { useAuth } from "../../hooks/useAuth";
import { useOrders } from "../../hooks/useOrders";
import { useProducts } from "../../hooks/useProducts";
import type { Order } from "../../types/Order";
import { getUserName } from "./orderUtils";
import { useUsers } from "../../hooks/useUsers";

interface OrderDetailsProps {
  order: Order;
  canCancel: boolean;
  onClose: () => void;
}

export default function OrderDetails({
  order,
  canCancel,
  onClose,
}: OrderDetailsProps) {
  const { user } = useAuth();
  const { cancelOrder } = useOrders();
  const { restoreStock } = useProducts();
  const { users } = useUsers();

  const [confirming, setConfirming] = useState(false);
  const [reason, setReason] = useState("");

  const isCanceled = order.status === "canceled";
  const reasonOk = reason.trim().length >= 3;

  const handleCancel = () => {
    if (!user || !reasonOk || isCanceled) return;

    cancelOrder(order.id, reason.trim(), user.id);
    restoreStock(order.items);
    onClose();
  };

  return (
    <Modal isOpen onClose={onClose} title={`Order #${order.token}`}>
      {isCanceled && (
        <div className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-300">
          <p className="font-semibold">This order was canceled</p>
          <p>Reason: {order.cancelReason ?? "-"}</p>
          <p className="text-red-300/70">
            By {getUserName(users, order.canceledBy)}
            {order.canceledAt &&
              ` on ${new Date(order.canceledAt).toLocaleString("en-GB")}`}
          </p>
        </div>
      )}

      <ReceiptView order={order} />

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
          className="flex-1 rounded-lg border border-line py-3 font-display text-lg font-semibold transition-colors hover:bg-raised"
        >
          Close
        </button>
      </div>

      {canCancel && !isCanceled && (
        <div className="mt-4 border-t border-line pt-4">
          {!confirming ? (
            <button
              onClick={() => setConfirming(true)}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-500 py-3 font-display text-lg font-semibold text-red-500 transition-colors hover:bg-red-500/10"
            >
              <Ban size={18} />
              Cancel order
            </button>
          ) : (
            <div className="space-y-3">
              <label htmlFor="cancel-reason" className="block text-gray-300">
                Reason for canceling
              </label>
              <textarea
                id="cancel-reason"
                rows={2}
                autoFocus
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="e.g. Customer changed mind, wrong order"
                className="w-full rounded-lg border border-line bg-card px-3 py-2 outline-none transition placeholder:text-gray-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/30"
              />
              <p className="text-sm text-gray-400">
                The items will be added back to stock.
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setConfirming(false);
                    setReason("");
                  }}
                  className="flex-1 rounded-lg border border-line py-3 font-display text-lg font-semibold transition-colors hover:bg-raised"
                >
                  Back
                </button>
                <button
                  onClick={handleCancel}
                  disabled={!reasonOk}
                  className="flex-1 rounded-lg bg-red-600 py-3 font-display text-lg font-semibold transition-colors hover:bg-red-500 disabled:opacity-40"
                >
                  Confirm cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}
