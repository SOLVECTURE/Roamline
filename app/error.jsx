"use client";
import Link from "next/link";
export default function ErrorPage({ reset }) {
  return (
    <main className="wrap narrow">
      <h1>This page couldn’t load</h1>
      <p>Try again or return to the collection.</p>
      <div className="choices">
        <button className="button" onClick={() => reset()}>
          Try again
        </button>
        <Link className="outline" href="/shop">
          Shop all
        </Link>
      </div>
    </main>
  );
}
