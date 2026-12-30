import Image from "next/image";
import Link from "next/link";
import { money, productHref } from "@/lib/products";
export function SearchResults({ term, matches }) {
  if (!matches.length) return <p>No matches for “{term.trim()}”.</p>;
  return (
    <>
      <h2 className="subhead">Products</h2>
      {matches.map((product) => (
        <Link className="line" key={product.id} href={productHref(product)}>
          <Image width={150} height={150} src={product.image} alt="" />
          <span>
            {product.name}
            <br />
            {product.color}
          </span>
          <b>{money(product.price)}</b>
        </Link>
      ))}
    </>
  );
}
