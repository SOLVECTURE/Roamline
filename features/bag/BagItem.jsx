import Image from "next/image";
import Link from "next/link";
import { money, productHref } from "@/lib/products";
export function BagItem({ item, change, remove }) {
  return (
    <article className="line">
      <Link href={productHref(item) + "?color=" + item.color}>
        <Image width={150} height={150} src={item.image} alt={item.name} />
      </Link>
      <div>
        <strong>{item.name}</strong>
        <p>
          {item.color}　/　{item.size}
        </p>
        <div className="choices">
          <label>
            Qty{" "}
            <select
              aria-label={"Quantity of " + item.name}
              value={item.quantity}
              onChange={(event) => change(item.key, Number(event.target.value))}
            >
              {Array.from({ length: 10 }, (_, i) => (
                <option key={i + 1}>{i + 1}</option>
              ))}
            </select>
          </label>
          <button className="text-button" onClick={() => remove(item)}>
            Remove
          </button>
        </div>
      </div>
      <b>{money(item.price * item.quantity)}</b>
    </article>
  );
}
