import Link from "next/link";
import Image from "next/image";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { ArrowRight } from "lucide-react";
import { products, categories, categoryHref } from "@/lib/products";
import s from "./home.module.css";
export function CategoryGrid() {
  return (
    <section>
      <div className="row section">
        <h2>Shop by category</h2>
        <Link href="/shop" className="more">
          Shop all <ArrowRight />
        </Link>
      </div>
      <RevealGroup className={s.tiles}>
        {[0, 2, 1, 3].map((i) => (
          <Link key={i} data-curtain="" href={categoryHref(categories[i])}>
            <Image
              fill
              sizes="(max-width:700px) 50vw, 36vw"
              alt=""
              src={"/field/category" + (i + 1) + ".webp"}
            />
            <span>
              {categories[i]}
              <sup>
                {products.filter((p) => p.category === categories[i]).length}
              </sup>
            </span>
            <ArrowRight />
          </Link>
        ))}
      </RevealGroup>
    </section>
  );
}
