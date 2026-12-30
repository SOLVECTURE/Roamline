import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePanels } from "./StoreShell";
import { navigation, footer } from "@/lib/navigation";
import { products, productHref, money } from "@/lib/products";
import { Search } from "@/features/search/Search";
import { Bag } from "@/features/bag/Bag";
import { ProductPurchase } from "@/features/product/ProductPurchase";
import { Look } from "@/features/home/Look";
export function Overlay({ panel }) {
  return (
    <AnimatePresence mode="wait">
      {panel && <Sheet key={panel.name} {...panel} />}
    </AnimatePresence>
  );
}
function Sheet({ name, product }) {
  const ref = useRef(null),
    { close } = usePanels();
  useEffect(() => {
    const dialog = ref.current,
      previous = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    dialog.querySelector("input[type=search]")?.focus();
    return () => {
      dialog.close();
      document.body.style.overflow = previous;
    };
  }, []);
  const mega = name === "Shop",
    hidden = { opacity: 0, ...(mega ? { y: -30 } : { x: "100%" }) };
  return (
    <motion.dialog
      ref={ref}
      aria-label={name}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          close();
        }
      }}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current || e.target.closest("a")) close();
      }}
      className={"drawer " + (mega ? "mega" : "")}
      initial={hidden}
      animate={{ x: 0, y: 0, opacity: 1 }}
      exit={{ ...hidden, transition: { duration: 0.19 } }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="sheet">
        <div className="row sheetHead">
          <strong>{name}</strong>
          <button className="icon" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {name === "Bag" ? (
          <Bag drawer />
        ) : name === "Search" ? (
          <Search query={{}} inline />
        ) : name === "Shop the look" ? (
          <Look />
        ) : product ? (
          <>
            <Image
              className="preview"
              src={product.image}
              width={600}
              height={600}
              alt={product.name}
            />
            <div className="row">
              <h2>{product.name}</h2>
              <strong>{money(product.price)}</strong>
            </div>
            {name === "Quick view" && (
              <>
                <p>{product.description}</p>
                <small>
                  {product.weight} · {product.material}
                </small>
              </>
            )}
            <p>Color · {product.color}</p>
            <ProductPurchase product={product} />
            <Link
              className="more"
              href={productHref(product) + "?color=" + product.color}
            >
              View full details <ArrowRight />
            </Link>
          </>
        ) : (
          <div className="menuColumns">
            <nav>
              {[
                ...navigation,
                ...footer.slice(1, 5),
                ["Compare gear", "/compare"],
              ].map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                  <ArrowRight size={20} />
                </Link>
              ))}
            </nav>
            {mega &&
              products.slice(0, 3).map((p) => (
                <Link key={p.id} href={productHref(p)}>
                  <Image src={p.photos[1]} width={380} height={380} alt="" />
                  <strong>{p.name}</strong>
                </Link>
              ))}
          </div>
        )}
      </div>
    </motion.dialog>
  );
}
