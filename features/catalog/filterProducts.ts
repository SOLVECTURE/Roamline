import { products, matches, type Product } from "../../lib/products.ts";
export type Filters = {
  Category: string[];
  Size: string[];
  Color: string[];
  min: number;
  max: number;
};
export const defaultFilters: Filters = {
  Category: [],
  Size: [],
  Color: [],
  min: 0,
  max: 250,
};
export const sortOptions = [
  "Featured",
  "Price: low to high",
  "Price: high to low",
];
export function filterProducts(
  filters: Filters,
  term = "",
  sort = sortOptions[0],
  source: Product[] = products,
) {
  const result = source.filter(
    (p) =>
      matches(p, term) &&
      (!filters.Category.length || filters.Category.includes(p.category)) &&
      (!filters.Size.length ||
        p.sizes.some(
          (s) => !p.soldOut.includes(s) && filters.Size.includes(s),
        )) &&
      (!filters.Color.length ||
        p.variants.some((c) => filters.Color.includes(c))) &&
      p.price >= filters.min &&
      p.price <= filters.max,
  );
  if (sort === sortOptions[1]) result.sort((a, b) => a.price - b.price);
  if (sort === sortOptions[2]) result.sort((a, b) => b.price - a.price);
  return result;
}
export function parseFilters(params: URLSearchParams) {
  const num = (key: string, fallback: number) =>
    Math.min(250, Math.max(0, Number(params.get(key)) || fallback));
  const min = num("min", 0);
  return {
    Category: params.getAll("category"),
    Size: params.getAll("size"),
    Color: params.getAll("color"),
    min,
    max: Math.max(min, params.get("max") === "0" ? 0 : num("max", 250)),
  };
}
