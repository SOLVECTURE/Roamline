"use client";
import Link from "next/link";

import { useState } from "react";
import { useStore } from "@/features/store/StoreContext";
import { products, productHref } from "@/lib/products";
import { ProductCard } from "@/features/catalog/ProductCard";
import { RemovalNotice } from "@/components/ui/RemovalNotice";

export function Wishlist() {
  const {
    state: { saved, preview },
    toggle,
  } = useStore();
  const [removed, setRemoved] = useState(preview?.removedSaved);
  function remove(id) {
    toggle(id);
    setRemoved(id);
  }
  function undo() {
    toggle(removed);
    setRemoved("");
  }
  return (
    <main className="wrap">
      <small>
        <Link href="/">Home</Link>　/　Wishlist
      </small>
      <h1>Wishlist</h1>
      {removed && (
        <RemovalNotice
          name={products.find((item) => item.id === removed)?.name}
          undo={undo}
        />
      )}
      {saved.length ? (
        <div className="grid four">
          {products
            .filter((item) => saved.includes(item.id))
            .map((product) => (
              <div key={product.id}>
                <ProductCard product={product} saved={saved} toggle={remove} />
                <Link className="button full" href={productHref(product)}>
                  Choose size
                </Link>
              </div>
            ))}
        </div>
      ) : (
        <p>
          Tap the heart on a product to save it here.{" "}
          <Link href="/shop">Shop all →</Link>
        </p>
      )}
    </main>
  );
}
