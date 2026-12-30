import Link from "next/link";
import Image from "next/image";
import { products, variant } from "@/lib/products";
export function ShellColors({ productHref }) {
  return (
    <main className="wrap">
      <h1>Shell colors</h1>
      <div className="grid">
        {products[0].variants.map((c) => (
          <Link key={c} href={productHref + "?color=" + c}>
            <Image
              alt=""
              src={variant(products[0], c).image}
              width={623}
              height={623}
            />
            {c}
          </Link>
        ))}
      </div>
    </main>
  );
}
