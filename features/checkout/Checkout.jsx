"use client";
import Link from "next/link";

import { OrderSummary } from "./OrderSummary";
import { OrderConfirmation } from "./OrderConfirmation";
import { CheckoutProgress } from "./CheckoutProgress";
import { DeliveryForm } from "./DeliveryForm";
import { PaymentForm } from "./PaymentForm";
import { ReviewOrder } from "./ReviewOrder";
import { useCheckout } from "./useCheckout";

export function Checkout({ step }) {
  const {
    items,
    delivery,
    order,
    ready,
    preview,
    setMethod,
    method,
    subtotal,
    shipping,
    saveDelivery,
    placeOrder,
  } = useCheckout();
  if (!ready)
    return (
      <div className="wrap" role="status">
        Loading checkout…
      </div>
    );
  if (step === "confirmation") return <OrderConfirmation order={order} />;
  if (items.length && step !== "delivery" && !delivery.email)
    return (
      <main className="wrap">
        <h1>Delivery details required</h1>
        <Link className="button" href="/checkout/delivery">
          Enter delivery details
        </Link>
      </main>
    );
  if (!items.length)
    return (
      <main className="wrap">
        <h1>Your bag is empty</h1>
        <Link className="button" href="/shop">
          Browse the collection
        </Link>
      </main>
    );
  return (
    <main className="wrap">
      <div className={"split checkout " + step}>
        <section key={step}>
          <small className="accent">GUEST CHECKOUT</small>
          <CheckoutProgress step={step} />
          {step === "delivery" && (
            <DeliveryForm
              {...{ delivery, saveDelivery, method, setMethod, subtotal }}
              invalidEmail={preview?.invalidEmail}
            />
          )}
          {step === "payment" && <PaymentForm delivery={delivery} />}
          {step === "review" && (
            <ReviewOrder {...{ delivery, placeOrder, shipping }} />
          )}
        </section>
        <OrderSummary items={items} shipping={shipping} checkout />
      </div>
    </main>
  );
}
