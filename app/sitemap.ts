import {
  products,
  productHref,
  categories,
  categoryHref,
} from "@/lib/products";
import { origin } from "@/lib/site";
export default function sitemap() {
  return [
    "/",
    "/shop",
    "/shop/under-150",
    "/story",
    "/help",
    "/contact",
    ...categories.map(categoryHref),
    ...products.map(productHref),
  ].map((path) => ({ url: new URL(path, origin).href }));
}
