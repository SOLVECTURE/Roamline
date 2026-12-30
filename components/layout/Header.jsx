"use client";
import Link from "next/link";
import {
  Menu,
  Search,
  Heart,
  UserRound,
  ShoppingBag,
  ChevronDown,
  ChevronLeft,
} from "lucide-react";
import { useStore } from "@/features/store/StoreContext";
import { itemCount } from "@/features/bag/bagItems";
import { usePanels } from "./StoreShell";
import { BrandMark } from "./BrandMark";
export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Roamline home">
      <BrandMark />
      ROAMLINE
    </Link>
  );
}
export function Header({ checkout }) {
  const { open } = usePanels(),
    { state } = useStore(),
    count = itemCount(state.bag);
  return (
    <header className="mast">
      <div className="mastInner">
        {!checkout && (
          <button
            className="mobileOnly icon"
            aria-label="Menu"
            onClick={() => open("Menu")}
          >
            <Menu />
          </button>
        )}
        <Brand />
        {checkout ? (
          <Link className="choices" href="/bag">
            <ChevronLeft />
            Back to bag
          </Link>
        ) : (
          <>
            <nav className="deskNav" aria-label="Main">
              <button onClick={() => open("Shop")} className="choices">
                Shop <ChevronDown size={16} />
              </button>
              <Link href="/shop/apparel">Apparel</Link>
              <Link href="/shop/footwear">Footwear</Link>
              <Link href="/shop/backpacks">Packs</Link>
              <Link href="/story">Our story</Link>
            </nav>
            <div className="tools">
              <button
                className="icon"
                aria-label="Search"
                onClick={() => open("Search")}
              >
                <Search />
              </button>
              <Link className="icon wide" aria-label="Account" href="/account">
                <UserRound />
              </Link>
              <Link
                className="icon wide"
                aria-label="Wishlist"
                href="/wishlist"
              >
                <Heart fill={state.saved.length ? "currentColor" : "none"} />
              </Link>
              <button
                className="icon"
                aria-label={"Bag, " + count + " items"}
                onClick={() => open("Bag")}
              >
                <ShoppingBag />
                {count > 0 && <b key={count}>{count}</b>}
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
