import Image from "next/image";
import { useState } from "react";
import { products, money } from "@/lib/products";
import { addToBag } from "@/features/bag/bagItems";
import { useStore } from "@/features/store/StoreContext";
import { usePanels } from "@/components/layout/StoreShell";
const kit = products.slice(0, 3);
export function Look() {
  const [choice, choose] = useState({}),
    { update } = useStore(),
    { open } = usePanels();
  const selected = kit.filter((p) => choice[p.id] !== "skip");
  function submit(e) {
    e.preventDefault();
    update(({ bag }) => ({
      bag: selected.reduce(
        (list, p) => addToBag(list, p, choice[p.id] || p.sizes[0]),
        bag,
      ),
    }));
    open("Bag");
  }
  return (
    <form onSubmit={submit}>
      <h2>The ridge kit</h2>
      <p>Choose your size or leave a piece out.</p>
      {kit.map((p) => (
        <article className="line" key={p.id}>
          <Image width={120} height={120} src={p.image} alt="" />
          <label>
            <strong>{p.name}</strong>
            <br />
            <select
              required
              value={choice[p.id] ?? (p.sizes.length === 1 ? p.sizes[0] : "")}
              onChange={(e) => choose({ ...choice, [p.id]: e.target.value })}
            >
              <option value="" disabled>
                Size
              </option>
              {p.sizes.map((v) => (
                <option disabled={p.soldOut.includes(v)} key={v}>
                  {v}
                </option>
              ))}
              <option value="skip">Skip</option>
            </select>
          </label>
          <b>${p.price}</b>
        </article>
      ))}
      <button disabled={!selected.length} className="button rust full">
        Add {selected.length} to bag ·{" "}
        {money(selected.reduce((t, p) => t + p.price, 0))}
      </button>
    </form>
  );
}
