import { subtotalOf, shippingFor } from "@/features/bag/bagItems";
import Link from "next/link";
import { money } from "@/lib/products";
import { OrderItems } from "./OrderItems";
export function OrderSummary({ items, shipping, checkout = false }) {
  const subtotal = subtotalOf(items);
  const shippingCost = shipping ?? shippingFor(subtotal);
  return (
    <aside className="panel summary">
      <h2 className="subhead">Order summary</h2>
      {checkout && <OrderItems items={items} />}
      <p className="row">
        Subtotal <strong>{money(subtotal)}</strong>
      </p>
      <p className="row">
        Shipping <strong>{shippingCost ? money(shippingCost) : "Free"}</strong>
      </p>
      <p className="row">
        Estimated tax <strong>$0.00</strong>
      </p>
      <hr />
      <p className="row">
        <strong>Total (USD)</strong>
        <strong>{money(subtotal + shippingCost)}</strong>
      </p>
      {!checkout && (
        <Link className="button rust full" href="/checkout/delivery">
          Guest checkout
        </Link>
      )}
    </aside>
  );
}
