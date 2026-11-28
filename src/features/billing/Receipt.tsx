import { Printer } from "lucide-react";
import Modal from "../../components/Modal";
import type { Order } from "../../types/Order";
import ReceiptView from "./ReceiptView";

interface ReceiptProps {
  order: Order;
  onClose: () => void;
}

export default function Receipt({ order, onClose }: ReceiptProps) {
  return (
    <Modal isOpen onClose={onClose} title="Payment successful">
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
          className="flex-1 rounded-lg bg-gold py-3 font-display text-lg font-semibold text-black transition hover:bg-gold-dark"
        >
          New order
        </button>
      </div>
    </Modal>
  );
}