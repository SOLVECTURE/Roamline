"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { RemovalNotice } from "@/components/ui/RemovalNotice";
import { OrderSummary } from "@/features/checkout/OrderSummary";
import { itemCount } from "./bagItems";
import { BagItem } from "./BagItem";
import { useBag } from "./useBag";
export function Bag({ drawer = false }) {
  const { bag, ready, removed, change, remove, undo } = useBag();
  const Tag = drawer ? "section" : "main",
    Heading = drawer ? "h2" : "h1";
  if (!ready) return <div className="skeleton" />;
  return (
    <Tag className={drawer ? "" : "wrap"}>
      <Heading>
        {bag.length ? "Your bag (" + itemCount(bag) + ")" : "Your bag is empty"}
      </Heading>
      {removed && <RemovalNotice name={removed.name} undo={undo} />}
      <div className={drawer || !bag.length ? "" : "split"}>
        <section>
          <AnimatePresence initial={false}>
            {bag.map((item) => (
              <motion.div
                key={item.key}
                layout
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
              >
                <BagItem {...{ item, change, remove }} />
              </motion.div>
            ))}
          </AnimatePresence>
          {drawer && bag.length > 0 && (
            <Link className="more" href="/bag">
              View full bag
            </Link>
          )}
        </section>
        {bag.length ? (
          <OrderSummary items={bag} />
        ) : (
          <Link className="button" href="/shop">
            Browse the collection
          </Link>
        )}
      </div>
    </Tag>
  );
}
