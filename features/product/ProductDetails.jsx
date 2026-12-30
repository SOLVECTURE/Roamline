import { Heart } from "lucide-react";
import { useStore } from "@/features/store/StoreContext";
import { swatches } from "@/lib/products";
import { ProductPurchase } from "./ProductPurchase";
export function ProductDetails({ product: p, setColor, view }) {
  const { state, toggle } = useStore(),
    saved = state.saved.includes(p.id);
  return (
    <section className="buy">
      <small className="accent">{p.category}</small>
      <div className="row">
        <h1>{p.name}</h1>
        <button
          className="icon favorite"
          aria-label="Toggle wishlist"
          aria-pressed={saved}
          onClick={() => toggle(p.id)}
        >
          <Heart fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <strong className="cost">${p.price}</strong>
      <p>{p.description}</p>
      <div className="choices">
        <strong>Color · {p.color}</strong>
        {p.variants.map((c) => (
          <button
            className="icon color"
            style={{ "--shade": swatches[c] }}
            aria-label={c}
            key={c}
            aria-pressed={c === p.color}
            onClick={() => setColor(c)}
          />
        ))}
      </div>
      <ProductPurchase product={p} view={view} sticky />
      <details open>
        <summary>Product details</summary>
        <ul>
          {p.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <p>
          {p.material} · {p.weight}
        </p>
      </details>
      <details>
        <summary>Care instructions</summary>
        <p>{p.care}</p>
      </details>
      <details>
        <summary>Shipping &amp; returns</summary>
        <p>
          Free standard shipping from $100. Return unworn items within 30 days.
        </p>
      </details>
    </section>
  );
}
