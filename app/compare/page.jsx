"use client";
import { useStore } from "@/features/store/StoreContext";
import { products, productHref } from "@/lib/products";
import Image from "next/image";
import Link from "next/link";
export default function Compare() {
  const { state, update } = useStore(),
    list = state.compare || [];
  return (
    <main className="wrap">
      <h1>Compare gear</h1>
      <p>Choose up to three products using the compare arrows in the shop.</p>
      <Link className="outline" href="/shop">
        Back to shop
      </Link>
      <div className="tableWrap">
        {list.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Gear</th>
                {list.map((id) => {
                  const p = products.find((x) => x.id === id);
                  return (
                    <th key={id}>
                      <Link href={productHref(p)}>
                        <Image width={180} height={180} src={p.image} alt="" />
                        {p.name}
                      </Link>
                      <br />
                      <button
                        className="text-button"
                        onClick={() =>
                          update({ compare: list.filter((x) => x !== id) })
                        }
                      >
                        Remove
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {["price", "material", "weight", "variants", "sizes", "care"].map(
                (k) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    {list.map((id) => {
                      const v = products.find((x) => x.id === id)[k];
                      return (
                        <td key={id}>
                          {Array.isArray(v)
                            ? v.join(", ")
                            : k === "price"
                              ? "$" + v
                              : v}
                        </td>
                      );
                    })}
                  </tr>
                ),
              )}
            </tbody>
          </table>
        )}
      </div>
    </main>
  );
}
