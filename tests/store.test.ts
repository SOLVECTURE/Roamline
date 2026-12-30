import test from "node:test";
import assert from "node:assert/strict";
import { products, variant } from "../lib/products.ts";
import {
  addToBag,
  itemCount,
  shippingFor,
  subtotalOf,
} from "../features/bag/bagItems.ts";
import {
  filterProducts,
  parseFilters,
  defaultFilters,
  sortOptions,
} from "../features/catalog/filterProducts.ts";
test("search understands common terms", () => {
  assert.equal(
    filterProducts(defaultFilters, "shoeS")[0].name,
    "Switchback Low",
  );
  assert.equal(
    filterProducts(defaultFilters, "rain jacket")[0].name,
    "Ridgeline Shell",
  );
});
test("filters intersect and exclude unavailable sizes", () => {
  const f = parseFilters(
    new URLSearchParams("category=Apparel&size=XL&color=Ember"),
  );
  assert.equal(filterProducts(f).length, 0);
  assert.equal(filterProducts({ ...f, Size: ["M"] }).length, 1);
});
test("sorting keeps source intact", () => {
  assert.equal(filterProducts(defaultFilters, "", sortOptions[1])[0].price, 36);
  assert.equal(products[0].price, 248);
});
test("bag validates sizes, separates colors and aggregates quantity", () => {
  const shell = products[0];
  assert.deepEqual(addToBag([], shell, "XL"), []);
  const bag = addToBag(
    addToBag(addToBag([], shell, "M"), shell, "M"),
    variant(shell, "Pine"),
    "M",
  );
  assert.equal(itemCount(bag), 3);
  assert.equal(bag.length, 2);
  assert.equal(subtotalOf(bag), 744);
});
test("shipping thresholds", () => {
  assert.equal(shippingFor(99), 8);
  assert.equal(shippingFor(100), 0);
  assert.equal(shippingFor(248, "express"), 18);
});
