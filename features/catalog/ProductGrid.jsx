"use client";
import { useStore } from "@/features/store/StoreContext";
import { ProductCard } from "./ProductCard";
import { RevealGroup } from "@/components/ui/RevealGroup";

export function ProductGrid({ products, four = false }) {
  const {
    state: { saved },
    toggle,
  } = useStore();
  return (
    <RevealGroup className={four ? "grid four" : "grid"}>
      {products.map((product) => (
        <ProductCard key={product.id} {...{ product, saved, toggle }} />
      ))}
    </RevealGroup>
  );
}
