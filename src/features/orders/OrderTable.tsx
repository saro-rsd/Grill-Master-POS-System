import type { Order, OrderStatus } from "../../types/Order";
import { ORDER_TYPE_LABELS } from "../../util/constants";
import { formatPrice } from "../../util/currency";
import { formatOrderTime } from "../../util/dateUtils";
import { getUserName } from "./orderUtils";

interface OrderTableProps {
  orders: Order[];
  onSelect: (order: Order) => void;
}
