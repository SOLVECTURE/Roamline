import { useState } from "react";
import { subtotalOf, shippingFor } from "@/features/bag/bagItems";
import { useStore } from "@/features/store/StoreContext";

export function useCheckout() {
  const {
    state: { bag: items, delivery, order, preview },
    update,
    ready,
  } = useStore();
  const [selection, setMethod] = useState(null);
  const method = selection ?? delivery.method ?? "standard";
  const subtotal = subtotalOf(items);
  const shipping = shippingFor(subtotal, method);
  const saveDelivery = (delivery) => update({ delivery });
  function placeOrder(shipping) {
    const id = "RL-" + Date.now().toString().slice(-5);
    update({ bag: [], order: { id, name: delivery.name, items, shipping } });
  }
  return {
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
  };
}
