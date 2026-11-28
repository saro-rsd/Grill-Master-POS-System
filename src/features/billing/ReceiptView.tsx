import { users } from "../../data/users";
import type { Order } from "../../types/Order";
import { ORDER_TYPE_LABELS } from "../../util/constants";
import { formatPrice } from "../../util/currency";

interface ReceiptViewProps {
  order: Order;
}


export default function ReceiptView({ order }: ReceiptViewProps) {
  const cashier = users.find((u) => u.id === order.cashierID);

  
}