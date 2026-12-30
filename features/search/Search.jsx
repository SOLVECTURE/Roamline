"use client";
import { useState } from "react";
import { products, matches } from "@/lib/products";
import { navigation } from "@/lib/navigation";
import { SearchResults } from "./SearchResults";
import Link from "next/link";
import Form from "next/form";
export function Search({ query, inline = false }) {
  const [term, set] = useState(typeof query.q === "string" ? query.q : "");
  const results = products.filter((p) => matches(p, term));
  const Tag = inline ? "section" : "main";
  return (
    <Tag className={inline ? "" : "wrap narrow"}>
      {!inline && <h1>Search</h1>}
      <Form action="/shop" className="search-form">
        <input
          name="q"
          type="search"
          aria-label="Search products"
          placeholder="Try rain jacket or shoes"
          value={term}
          onChange={(e) => set(e.target.value)}
          required
        />
        <button className="button">Search</button>
      </Form>
      <div aria-live="polite">
        {term.trim() && <SearchResults term={term} matches={results} />}
      </div>
      <nav className="choices" aria-label="Categories">
        {navigation.slice(0, 5).map(([label, href]) => (
          <Link className="outline" key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>
    </Tag>
  );
}
