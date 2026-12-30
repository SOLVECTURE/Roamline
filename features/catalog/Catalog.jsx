"use client";
import { useState, useRef, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { categories, products, variant } from "@/lib/products";
import { SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import { Filters } from "./Filters";
import {
  defaultFilters,
  filterProducts,
  parseFilters,
  sortOptions,
} from "./filterProducts";
import { ProductGrid } from "./ProductGrid";
import s from "./catalog.module.css";
import { useStore } from "@/features/store/StoreContext";
export function Catalog({ section }) {
  const params = useSearchParams(),
    term = params.get("q")?.trim() || "",
    category = categories.find((c) => c.toLowerCase() === section),
    sale = section === "under-150";
  const source = products.filter(
    (p) => (!category || p.category === category) && (!sale || p.price < 150),
  );
  const { state } = useStore();
  const base = state.preview?.filters || parseFilters(params);
  const active = category ? { ...base, Category: [] } : base;
  const [hidden, hide] = useState(false),
    [draft, setDraft] = useState(active),
    sheet = useRef(null),
    touch = useRef(null);
  const sort = ["", "price-asc", "price-desc"].indexOf(
    params.get("sort") || "",
  );
  const shown = filterProducts(active, term, sortOptions[sort], source);
  function sync(data, next = sort) {
    const p = new URLSearchParams();
    if (params.has("theme")) p.set("theme", params.get("theme"));
    if (term) p.set("q", term);
    if (next > 0) p.set("sort", ["", "price-asc", "price-desc"][next]);
    for (const key of ["Category", "Size", "Color"])
      data[key].forEach((value) => p.append(key.toLowerCase(), value));
    if (data.min) p.set("min", data.min);
    if (data.max !== 250) p.set("max", data.max);
    window.history.replaceState(
      null,
      "",
      location.pathname + (p.size ? "?" + p : ""),
    );
  }
  const chips = ["Category", "Size", "Color"].flatMap((k) =>
    active[k].map((v) => ({
      label: v,
      clear: () => sync({ ...active, [k]: active[k].filter((x) => x !== v) }),
    })),
  );
  if (active.min || active.max !== 250)
    chips.push({
      label: "$" + active.min + " – $" + active.max,
      clear: () => sync({ ...active, min: 0, max: 250 }),
    });
  const common = { category, source, term };
  const count = filterProducts(draft, term, undefined, source).length;
  useEffect(() => {
    const media = matchMedia("(min-width:901px)");
    const close = () => sheet.current?.close();
    media.addEventListener("change", close);
    return () => media.removeEventListener("change", close);
  }, []);
  return (
    <main className="wrap">
      <small>
        <Link href="/">Home</Link> / <Link href="/shop">Collection</Link>
      </small>
      <h1>
        {term
          ? "Results for “" + term + "”"
          : sale
            ? "Under $150"
            : category || "Shop all"}
      </h1>
      <div className={s.toolbar}>
        <button
          className={"outline " + s.desktop}
          onClick={() => hide(!hidden)}
          aria-expanded={!hidden}
        >
          <SlidersHorizontal size={17} />
          {hidden ? "Show" : "Hide"} filters
        </button>
        <button
          className={"outline " + s.mobile}
          onClick={() => {
            setDraft(active);
            sheet.current.showModal();
          }}
        >
          <SlidersHorizontal size={17} />
          Filters{chips.length ? " (" + chips.length + ")" : ""}
        </button>
        <strong aria-live="polite">
          {shown.length} {shown.length === 1 ? "product" : "products"}
        </strong>
        <Link className={s.compare} href="/compare">
          Compare ({state.compare?.length || 0})
        </Link>
        <select
          aria-label="Sort by"
          value={Math.max(0, sort)}
          onChange={(e) => sync(active, +e.target.value)}
        >
          {sortOptions.map((v, i) => (
            <option value={i} key={v}>
              {v}
            </option>
          ))}
        </select>
      </div>
      {chips.length > 0 && (
        <div className={s.chips}>
          {chips.map((c) => (
            <button key={c.label} onClick={c.clear}>
              {c.label}
              <X size={14} />
            </button>
          ))}
          <button onClick={() => sync(defaultFilters)}>Reset</button>
        </div>
      )}
      <div className={!hidden ? s.layout : ""}>
        {!hidden && (
          <aside className={s.desktop}>
            <Filters {...common} value={active} set={(data) => sync(data)} />
          </aside>
        )}
        {shown.length ? (
          <ProductGrid
            four={hidden}
            products={shown.map((p) =>
              variant(
                p,
                active.Color.find((c) => p.variants.includes(c)),
              ),
            )}
          />
        ) : (
          <div className="panel">
            <h2>No matches</h2>
            <p>Try a different search or remove a filter.</p>
            <Link className="button" href="/shop">
              Browse all gear
            </Link>
          </div>
        )}
      </div>
      <dialog
        aria-label="Filter products"
        ref={sheet}
        className={s.sheet}
        onClick={(e) => {
          if (e.target === sheet.current) sheet.current.close();
        }}
      >
        <div>
          <div
            className="row"
            onTouchStart={(e) => (touch.current = e.touches[0].clientY)}
            onTouchEnd={(e) => {
              if (e.changedTouches[0].clientY - touch.current > 65)
                sheet.current.close();
            }}
          >
            <h2>Filters</h2>
            <button
              className="icon"
              aria-label="Close filters"
              onClick={() => sheet.current.close()}
            >
              <X />
            </button>
          </div>
          <Filters {...common} value={draft} set={setDraft} />
          <button
            className="button full"
            onClick={() => {
              sync(draft);
              sheet.current.close();
            }}
          >
            Show {count} {count === 1 ? "product" : "products"}
          </button>
        </div>
      </dialog>
    </main>
  );
}
