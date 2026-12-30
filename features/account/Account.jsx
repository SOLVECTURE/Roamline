"use client";
import Link from "next/link";

import { accountLinks } from "@/lib/navigation";
import { useStore } from "@/features/store/StoreContext";
import { AccountForm } from "./AccountForm";
import { AccountOrders } from "./AccountOrders";

const headings = {
  profile: "Profile",
  addresses: "Saved addresses",
  orders: "Orders",
};

export function Account({ section }) {
  const { state, ready } = useStore();
  if (!ready) return null;
  const heading =
    section === "order"
      ? "Order " + (state.order?.id || "")
      : headings[section] || "My account";
  return (
    <main className="wrap">
      <div className="account-layout">
        <nav aria-label="Account" className="stack">
          {accountLinks.map(([label, href]) => (
            <Link className="outline" key={href} href={href}>
              {label}
            </Link>
          ))}
          <Link className="outline" href="/auth">
            Sign in
          </Link>
        </nav>
        <section>
          <h1>{heading}</h1>
          {["profile", "addresses"].includes(section) && (
            <AccountForm profile={section === "profile"} />
          )}
          {["orders", "order"].includes(section) && (
            <AccountOrders order={state.order} detail={section === "order"} />
          )}
          {!section && (
            <>
              <h2>{state.profile.name || "Welcome to ROAMLINE"}</h2>
              <p>{state.profile.email}</p>
              <div className="choices">
                {accountLinks.slice(1).map(([label, href]) => (
                  <Link className="outline" key={href} href={href}>
                    {label}
                  </Link>
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
