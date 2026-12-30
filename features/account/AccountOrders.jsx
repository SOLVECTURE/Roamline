import Link from "next/link";
import { money } from "@/lib/products";
export function AccountOrders({ order, detail }) {
  if (!order) return <p>No orders yet.</p>;
  if (!detail)
    return (
      <Link className="outline" href="/account/order">
        Order {order.id}
      </Link>
    );
  return (
    <>
      <p>Demo order</p>
      {order.items.map((item) => (
        <p key={item.key}>
          {item.quantity} × {item.name} · {money(item.price * item.quantity)}
        </p>
      ))}
    </>
  );
}
