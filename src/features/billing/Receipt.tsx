import { Printer } from "lucide-react";
import Modal from "../../components/Modal";
import {users} from "../../data/users"
import type { Order } from "../../types/Order";
import { formatPrice } from "../../util/currency";

interface ReceiptProps {
    order: Order;
    onClose: ()=> void;
}

export default function Receipt ({order, onClose}: ReceiptProps){
    const cashier = users.find((u) => u.id === order.cashierID);

    return(
        
    );
};