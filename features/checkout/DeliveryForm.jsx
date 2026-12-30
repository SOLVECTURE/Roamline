import { Field } from "@/components/ui/Field";
import { ShippingOptions } from "./ShippingOptions";

const fields = [
  ["Email address", "email", "email"],
  ["Full name", "text", "name"],
  ["Street address", "text", "street"],
  ["City", "text", "city"],
  ["State", "text", "state"],
  ["ZIP code", "text", "zip"],
];

import { useRouter } from "next/navigation";
export function DeliveryForm({
  delivery,
  saveDelivery,
  method,
  setMethod,
  subtotal,
  invalidEmail,
}) {
  const router = useRouter();
  function submit(event) {
    event.preventDefault();
    saveDelivery({
      ...Object.fromEntries(new FormData(event.currentTarget)),
      method,
    });
    router.push("/checkout/payment");
  }
  return (
    <>
      <h1>Delivery details</h1>
      <p>
        Demo checkout. Use a fictional US address. Details stay in this browser.
      </p>
      <form onSubmit={submit}>
        {fields.map(([label, type, name]) => (
          <Field
            key={name}
            {...{ label, type, name }}
            defaultValue={delivery[name]}
          />
        ))}
        {invalidEmail && (
          <p className="accent">Enter an email like alex@example.com.</p>
        )}
        <ShippingOptions {...{ method, setMethod, subtotal }} />
        <button className="button rust full">Continue to payment</button>
      </form>
    </>
  );
}
