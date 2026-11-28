import { createContext } from "react";
import type { ReactNode } from "react";
import type { Order } from "../types/Order";
import {orders as mockOrders} from "../data/orders";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface OrderContextType{
    orders : Order[];
    addOrder: (order: Order) => void;
    cancelOrder: (id: string, reason: string, canceledBy: string) => void;
}

export const OrderContext = createContext<OrderContextType | undefined>(
  undefined,
);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useLocalStorage<Order[]>("orders", mockOrders);

  const addOrder = (order: Order) => setOrders((prev) => [order, ...prev]);

  const cancelOrder = (id: string, reason: string, canceledBy: string) =>
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id
          ? {
              ...order,
              status: "canceled",
              cancelReason: reason,
              canceledBy,
              canceledAt: new Date().toISOString(),
            }
          : order,
      ),
    );

  return (
    <OrderContext.Provider value={{ orders, addOrder, cancelOrder }}>
      {children}
    </OrderContext.Provider>
  );
}