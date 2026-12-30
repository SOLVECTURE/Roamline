import { useState, useRef, useEffect } from "react";
import { useStore } from "@/features/store/StoreContext";
import { usePanels } from "@/components/layout/StoreShell";
import { addToBag } from "@/features/bag/bagItems";
import { SizeGuide } from "./SizeGuide";
export function ProductPurchase({ product: p, view, sticky = false }) {
  const { update, state } = useStore(),
    { open } = usePanels();
  const [size, choose] = useState(
    view === "medium" ? "M" : p.sizes.length === 1 ? p.sizes[0] : "",
  );
  const [guide, set] = useState(view === "size-guide"),
    [error, warn] = useState(false),
    [bar, show] = useState(false);
  const target = useRef(null);
  useEffect(() => {
    if (!sticky) return;
    const observer = new IntersectionObserver(([e]) => show(!e.isIntersecting));
    observer.observe(target.current);
    return () => observer.disconnect();
  }, [sticky]);
  const limited = state.bag.some(
    (x) =>
      x.id === p.id &&
      x.color === p.color &&
      x.size === size &&
      x.quantity >= 10,
  );
  function add() {
    if (!size) {
      warn(true);
      target.current.scrollIntoView({ block: "center" });
      target.current.querySelector(".outline:not(:disabled)")?.focus();
      return;
    }
    update(({ bag }) => ({ bag: addToBag(bag, p, size) }));
    open("Bag");
  }
  const text = limited
    ? "Limit of 10 reached"
    : size
      ? "Add to bag"
      : "Select a size";
  return (
    <div ref={target}>
      <div className="row sizeLabel">
        <strong>Size</strong>
        {p.sizes.length > 1 && (
          <button
            className="text-button"
            onClick={() => set(!guide)}
            aria-expanded={guide}
          >
            Size guide
          </button>
        )}
      </div>
      {guide && <SizeGuide product={p} />}
      <div className="choices">
        {p.sizes.map((v) => (
          <button
            key={v}
            disabled={p.soldOut.includes(v)}
            className="outline"
            aria-pressed={v === size}
            onClick={() => {
              choose(v);
              warn(false);
            }}
          >
            {v}
          </button>
        ))}
      </div>
      {error && <p role="alert">Choose an available size to continue.</p>}
      <button disabled={limited} className="button rust full" onClick={add}>
        {text}
      </button>
      {bar && (
        <div className="stickyBuy">
          <strong>
            {p.name} · ${p.price}
          </strong>
          <button className="button rust" disabled={limited} onClick={add}>
            {text}
          </button>
        </div>
      )}
    </div>
  );
}
