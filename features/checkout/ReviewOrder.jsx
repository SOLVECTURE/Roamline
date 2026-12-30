import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
export function ReviewOrder({ delivery, placeOrder, shipping }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  return (
    <>
      <h1>Review your order</h1>
      <div className="panel">
        <div className="row">
          <strong>Delivery</strong>
          <Link href="/checkout/delivery">Edit</Link>
        </div>
        <p>
          {[
            delivery.name,
            delivery.street,
            delivery.city,
            delivery.state,
            delivery.zip,
          ]
            .filter(Boolean)
            .join(", ") || "Delivery details required"}
        </p>
        <div className="row">
          <strong>Payment</strong>
          <Link href="/checkout/payment">Edit</Link>
        </div>
        <p>Demo card ending in 4242</p>
      </div>
      <button
        className="button rust full"
        disabled={!delivery.email || pending}
        onClick={() => {
          setPending(true);
          placeOrder(shipping);
          router.push("/checkout/confirmation");
        }}
      >
        {pending ? "Placing order…" : "Place demo order"}
      </button>
    </>
  );
}
