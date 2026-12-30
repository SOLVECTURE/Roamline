"use client";
import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, Plus, Check, GitCompareArrows } from "lucide-react";
import { productHref, swatches } from "@/lib/products";
import { usePanels } from "@/components/layout/StoreShell";
import { useStore } from "@/features/store/StoreContext";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { remember, restoreCard } from "@/features/product/transition";
export function ProductCard({ product: p, saved, toggle }) {
  const { open } = usePanels(),
    { state, update } = useStore(),
    path = usePathname();
  const photo = useRef(null);
  useLayoutEffect(() => restoreCard(photo.current, p.id), [p.id]);
  const wished = saved.includes(p.id),
    list = state.compare || [],
    compared = list.includes(p.id);
  return (
    <article className="card">
      <div ref={photo} className="cardPhoto">
        <Link
          href={
            productHref(p) +
            (p.color !== p.variants[0] ? "?color=" + p.color : "")
          }
          onClick={(e) => remember(e, p)}
          aria-label={p.name}
        >
          <Image
            src={p.image}
            data-product={p.id}
            width={623}
            height={623}
            alt={p.name}
            sizes="(max-width:900px) 46vw, 26vw"
          />
          <Image
            src={p.photos[1]}
            width={623}
            height={623}
            alt=""
            sizes="(max-width:900px) 46vw, 26vw"
            className="alternate"
          />
        </Link>
        <button
          className="icon heart"
          aria-label={
            (wished ? "Remove from" : "Add to") + " wishlist, " + p.name
          }
          aria-pressed={wished}
          onClick={() => toggle(p.id)}
        >
          <Heart fill={wished ? "currentColor" : "none"} />
        </button>
        <div className="quick">
          <button
            className="icon"
            aria-label={"Quick view " + p.name}
            onClick={() => open("Quick view", p)}
          >
            <Eye />
          </button>
          <button
            onClick={() => open("Quick add", p)}
            aria-label={"Quick add " + p.name}
          >
            <Plus size={18} />
            <span>Quick add</span>
          </button>
        </div>
      </div>
      <Link
        href={
          productHref(p) +
          (p.color !== p.variants[0] ? "?color=" + p.color : "")
        }
        className="row"
        onClick={(e) => remember(e, p)}
      >
        <strong>{p.name}</strong>
        <strong>${p.price}</strong>
      </Link>
      <div className="row">
        <small>
          {p.variants.map((c) => (
            <i key={c} style={{ background: swatches[c] }} />
          ))}{" "}
          {p.color}
        </small>
        {path.startsWith("/shop") && (
          <button
            className="icon"
            aria-label={"Compare " + p.name}
            aria-pressed={compared}
            disabled={!compared && list.length >= 3}
            onClick={() =>
              update({
                compare: compared
                  ? list.filter((id) => id !== p.id)
                  : [...list, p.id],
              })
            }
          >
            {compared ? <Check /> : <GitCompareArrows />}
          </button>
        )}
      </div>
    </article>
  );
}
