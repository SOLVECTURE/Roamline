import type { Product } from "../../lib/products";
export type Line = Product & { key: string; size: string; quantity: number };
export function addToBag(bag: Line[], product: Product, size: string) {
  if (!product.sizes.includes(size) || product.soldOut.includes(size))
    return bag;
  const key = product.id + "-" + product.color + "-" + size;
  if (!bag.some((item) => item.key === key))
    return [...bag, { ...product, size, key, quantity: 1 }];
  return bag.map((item) =>
    item.key === key
      ? { ...item, quantity: Math.min(item.quantity + 1, 10) }
      : item,
  );
}
export const itemCount = (items: Line[]) =>
  items.reduce((sum, item) => sum + item.quantity, 0);
export const subtotalOf = (items: Line[]) =>
  items.reduce((total, item) => total + item.price * item.quantity, 0);
export const shippingFor = (subtotal: number, method = "standard") =>
  method === "express" ? 18 : subtotal >= 100 ? 0 : 8;
export type Order = {
  id: string;
  name: string;
  items: Line[];
  shipping: number;
};
