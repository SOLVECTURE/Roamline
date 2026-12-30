"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus, ScanLine } from "lucide-react";
import { usePanels } from "@/components/layout/StoreShell";
import { products } from "@/lib/products";
import s from "./home.module.css";
export function Hero() {
  const { open } = usePanels();
  return (
    <section className={s.hero}>
      <picture className={s.backdrop}>
        <source
          type="image/avif"
          media="(max-width: 700px)"
          srcSet="/field/mobile.avif"
        />
        <source media="(max-width: 700px)" srcSet="/field/mobile.webp" />
        <Image
          loading="eager"
          fetchPriority="high"
          src="/field/portland.webp"
          fill
          sizes="(max-width: 1100px) 1370px, 100vw"
          alt="Hiker in a rust shell overlooking Portland"
        />
      </picture>
      <div className={s.copy}>
        <span className={s.label}>Portland, Oregon</span>
        <h1>
          <span>
            <b>Past the</b>
          </span>
          <span>
            <b>
              last stop<i>.</i>
            </b>
          </span>
        </h1>
        <p>
          Rain shells, trail shoes and daypacks for the walk from the streetcar
          to the ridge.
        </p>
        <Link href="/shop" className="button lightBtn">
          Shop the collection <ArrowRight size={20} />
        </Link>
      </div>
      <button
        className={s.spot}
        aria-label="Quick view Ridgeline Shell"
        onClick={() => open("Quick view", products[0])}
      >
        <Plus />
        <span>Ridgeline Shell · $248</span>
      </button>
      <button className={s.look} onClick={() => open("Shop the look")}>
        <ScanLine size={19} />
        Shop the look
      </button>
    </section>
  );
}
