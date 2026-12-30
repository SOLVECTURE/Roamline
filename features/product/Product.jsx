"use client";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { categoryHref, products, variant } from "@/lib/products";
import { ProductGrid } from "@/features/catalog/ProductGrid";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { ProductGallery } from "./ProductGallery";
import { ProductDetails } from "./ProductDetails";
import { useStore } from "@/features/store/StoreContext";
export function Product({ product: p, view }) {
  const params = useSearchParams();
  const color = params.get("color") || p.color;
  function set(c) {
    const q = new URLSearchParams(params);
    q.set("color", c);
    window.history.replaceState(null, "", "?" + q);
  }
  const product = variant(p, color);
  const { ready, state, update } = useStore();
  const recent = (state.recent || [])
    .filter((id) => id !== p.id)
    .map((id) => products.find((x) => x.id === id))
    .filter(Boolean);
  useEffect(() => {
    if (ready)
      update((s) => ({
        recent: [p.id, ...(s.recent || []).filter((id) => id !== p.id)].slice(
          0,
          5,
        ),
      }));
  }, [ready, p.id]);
  return (
    <RevealGroup as="main" className="wrap" selector=":scope > h2">
      <small>
        <Link href="/shop">Shop all</Link> /{" "}
        <Link href={categoryHref(p.category)}>{p.category}</Link> / {p.name}
      </small>
      <div className="product-layout">
        <ProductGallery key={product.image} product={product} view={view} />
        <ProductDetails product={product} setColor={set} view={view} />
      </div>
      <h2>Pairs well with</h2>
      <ProductGrid products={p.related.map((i) => products[i])} four />
      {recent.length > 0 && (
        <>
          <h2 className="section">Recently viewed</h2>
          <ProductGrid products={recent} four />
        </>
      )}
    </RevealGroup>
  );
}
