import { useState } from "react";
import { Ban, Printer } from "lucide-react";
import Modal from "../../components/Modal";
import ReceiptView from "../billing/ReceiptView";
import { useAuth } from "../../hooks/useAuth";
import { useOrders } from "../../hooks/useOrders";
import { useProducts } from "../../hooks/useProducts";
import type { Order } from "../../types/Order";
import { getUserName } from "./orderUtils";

interface OrderDetailsProps {
  order: Order;
  canCancel: boolean;
  onClose: () => void;
}


