import { categories, sizes, colors, swatches, matches } from "@/lib/products";
import { defaultFilters } from "./filterProducts";
import s from "./catalog.module.css";
export function Filters({ value, set, source, term, category }) {
  const pool = source.filter((p) => matches(p, term));
  function choose(group, v) {
    const list = value[group];
    set({
      ...value,
      [group]: list.includes(v) ? list.filter((x) => x !== v) : [...list, v],
    });
  }
  return (
    <div className={s.filters}>
      <button className="text-button" onClick={() => set(defaultFilters)}>
        Reset
      </button>
      {Object.entries({ Category: categories, Size: sizes, Color: colors }).map(
        ([group, items]) =>
          group === "Category" && category ? null : (
            <details open key={group}>
              <summary>{group}</summary>
              <div className={group === "Size" ? "choices" : "stack"}>
                {items.map((v) => {
                  const pressed = value[group].includes(v);
                  const amount = pool.filter((p) =>
                    group === "Category"
                      ? p.category === v
                      : group === "Size"
                        ? p.sizes.includes(v) && !p.soldOut.includes(v)
                        : p.variants.includes(v),
                  ).length;
                  if (!amount && !pressed && group !== "Category") return null;
                  return (
                    <button
                      key={v}
                      disabled={!amount && !pressed}
                      className={group === "Size" ? "outline" : s.option}
                      aria-pressed={pressed}
                      onClick={() => choose(group, v)}
                    >
                      {group === "Color" && (
                        <i style={{ background: swatches[v] }} />
                      )}
                      {v}
                      {group === "Category" && <small>{amount}</small>}
                    </button>
                  );
                })}
              </div>
            </details>
          ),
      )}
      <details open>
        <summary>Price</summary>
        <div className="row">
          <strong>${value.min}</strong>
          <strong>${value.max}</strong>
        </div>
        <div className={s.range}>
          <input
            type="range"
            min="0"
            max="250"
            aria-label="Minimum price"
            value={value.min}
            onChange={(e) =>
              set({ ...value, min: Math.min(+e.target.value, value.max) })
            }
          />
          <input
            type="range"
            min="0"
            max="250"
            aria-label="Maximum price"
            value={value.max}
            onChange={(e) =>
              set({ ...value, max: Math.max(+e.target.value, value.min) })
            }
          />
        </div>
      </details>
    </div>
  );
}
