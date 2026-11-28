import { CreditCard, ShoppingCart, Trash2 } from "lucide-react";
import { useCart } from "../../hooks/useCart";
import { formatPrice } from "../../util/currency";
import CartItemRow from "./CartItemRow";
import { useState } from "react";
import Checkout from "../billing/Checkout";
import { useAuth } from "../../hooks/useAuth";
import { useOrders } from "../../hooks/useOrders";
import { useProducts } from "../../hooks/useProducts";
import type { CheckoutResult, Order } from "../../types/Order";
import { getNextToken } from "../billing/billingUtils";
import Receipt from "../billing/Receipt";

export default function Cart() {
  const { items, subtotal, changeQty, removeItem, clearCart } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const { user } = useAuth();
  const { orders, addOrder } = useOrders();
  const { reduceStock } = useProducts();

  const [placeOrder, setPlaceOrder] = useState<Order | null>(null);

  const handleConfirm = ({
    method,
    received,
    orderType,
    discount,
  }: CheckoutResult) => {
    if (!user) return;

    const order: Order = {
      id: `o${Date.now()}`,
      token: getNextToken(orders),
      orderType,
      items,
      subtotal,
      discount,
      total: subtotal - discount,
      paymentMethod: method,
      cashierID: user.id,
      date: new Date().toISOString(),
      status: "completed",
      received,
    };
    addOrder(order);
    reduceStock(items);
    clearCart();
    setCheckoutOpen(false);
    setPlaceOrder(order);
  };

  const isEmpty = items.length === 0;

  return (
    <aside className="flex w-96 flex-col rounded-xl border border-line bg-panel p-4">
      <h2 className="flex items-center gap-2 text-xl font-semibold">
        <ShoppingCart size={22} />
        Current Order
      </h2>

      <div className="mt-3 flex-1 overflow-y-auto">
        {isEmpty ? (
          <p className="mt-10 text-center text-gray-400">
            Cart is empty. Tap a product to add it.
          </p>
        ) : (
          items.map((item) => (
            <CartItemRow
              key={item.id}
              item={item}
              onChangeQty={changeQty}
              onRemove={removeItem}
            />
          ))
        )}
      </div>

      <div className="border-t border-line pt-3">
        <div className="flex justify-between text-xl font-bold">
          <span>Total</span>
          <span className="text-gold">{formatPrice(subtotal)}</span>
        </div>

        <div className="mt-4 flex gap-3">
          <button
            onClick={clearCart}
            disabled={isEmpty}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gold py-3 font-semibold text-gold hover:bg-gold/10 disabled:opacity-40"
          >
            <Trash2 size={18} />
            clear
          </button>

          <button
            onClick={() => setCheckoutOpen(true)}
            disabled={isEmpty}
            className="flex flex-2 items-center justify-center gap-2 rounded-lg bg-gold py-3 font-semibold text-black hover:bg-gold-dark disabled:opacity-40"
          >
            <CreditCard size={18} />
            Pay
          </button>
        </div>
      </div>
      {checkoutOpen && (
        <Checkout
          subtotal={subtotal}
          onClose={() => setCheckoutOpen(false)}
          onConfirm={handleConfirm}
        />
      )}
      {placeOrder && (
        <Receipt order={placeOrder} onClose={() => setPlaceOrder(null)} />
      )}
    </aside>
  );
}
