import { categories, categoryHref } from "./products";
export const navigation = [
  ["Shop all", "/shop"],
  ...categories.map((name) => [name, categoryHref(name)]),
  ["Our story", "/story"],
];
export const footer = [
  ["Shop all", "/shop"],
  ["Wishlist", "/wishlist"],
  ["My account", "/account"],
  ["Shipping & returns", "/help"],
  ["Contact us", "/contact"],
  ["Our story", "/story"],
];
export const accountLinks = [
  ["Overview", "/account"],
  ["Profile", "/account/profile"],
  ["Addresses", "/account/addresses"],
  ["Orders", "/account/orders"],
];
