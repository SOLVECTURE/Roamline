import Image from "next/image";
import { money } from "@/lib/products";
export function OrderItems({ items }) {
  return items.map((item) => (
    <article className="line" key={item.key}>
      <Image width={150} height={150} src={item.image} alt="" />
      <div>
        <strong>{item.name}</strong>
        <p>
          {item.color}　/　{item.size}
        </p>
        <small>Qty {item.quantity}</small>
      </div>
      <b>{money(item.price * item.quantity)}</b>
    </article>
  ));
}
