import Link from "next/link";
import { Check } from "lucide-react";
import { OrderSummary } from "./OrderSummary";
export function OrderConfirmation({ order }) {
  if (!order)
    return (
      <main className="wrap narrow">
        <h1>No order yet</h1>
        <p>Your confirmation will appear here after checkout.</p>
        <Link className="button" href="/shop">
          Explore the collection
        </Link>
      </main>
    );
  return (
    <main className="wrap narrow">
      <Check className="confirmed" size={44} aria-hidden />
      <small className="accent">Order {order.id}</small>
      <h1>Thanks, {(order.name || "there").split(" ")[0]}.</h1>
      <p>Your demo order has been recorded on this device.</p>
      <OrderSummary items={order.items} shipping={order.shipping} checkout />
      <Link className="button" href="/shop">
        Continue shopping
      </Link>
    </main>
  );
}
