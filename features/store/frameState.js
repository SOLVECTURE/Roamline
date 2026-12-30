import { products } from "@/lib/products";
export const initialState = {
  saved: [],
  compare: [],
  recent: [],
  bag: [],
  delivery: {},
  profile: {},
  address: {},
  order: null,
};
export function frameState(frame) {
  const id = Number(frame);
  const checkout = id >= 32 && id <= 48;
  const account = id >= 53 && id <= 57;
  const quantity = [30, 33, 35, 38, 40, 42, 44, 46, 48].includes(id) ? 2 : 1;
  const express = [34, 35, 39, 40, 43, 44, 47, 48].includes(id);
  const bag = [
    { ...products[0], size: "M", key: "ridgeline-shell-Ember-M", quantity },
  ];
  const profile = { name: "Alex Rowan", email: "alex@example.com" };
  const address = {
    name: profile.name,
    street: "42 Fir Grove",
    city: "Portland",
    state: "Oregon",
    zip: "97205",
  };
  return {
    ...initialState,
    preview: {
      filters:
        id === 7
          ? {
              Category: ["Apparel"],
              Size: ["M"],
              Color: ["Ember"],
              min: 150,
              max: 250,
            }
          : null,
      removedItem: id === 31 ? bag[0] : null,
      removedSaved: id === 28 ? products[0].id : "",
      invalidEmail: id === 36,
    },
    saved: id === 27 ? [products[0].id] : [],
    bag: [29, 30, 65].includes(id) || (checkout && id < 45) ? bag : [],
    delivery: checkout
      ? {
          ...address,
          email: id === 36 ? "alex@" : profile.email,
          method: express ? "express" : "standard",
        }
      : {},
    profile: account ? profile : {},
    address: account ? address : {},
    order:
      (id >= 45 && id <= 48) || account
        ? {
            id: "RL-10482",
            name: profile.name,
            items: bag,
            shipping: express ? 18 : 0,
          }
        : null,
  };
}
