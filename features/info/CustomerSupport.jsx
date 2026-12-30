import Link from "next/link";
export function CustomerSupport() {
  return (
    <main className="wrap narrow">
      <small>
        <Link href="/">Home</Link>　/　Help
      </small>
      <h1>Customer support</h1>
      {[
        [
          "When will my order arrive?",
          "Standard shipping takes 3–5 business days. Express shipping takes 1–2 business days.",
        ],
        ["How do I return my order?", "Return unworn items within 30 days."],
        [
          "How much does shipping cost?",
          "Standard shipping is free on orders of $100 or more.",
        ],
      ].map(([label, answer]) => (
        <details key={label} open>
          <summary>{label}</summary>
          <p>{answer}</p>
        </details>
      ))}
      <Link className="button" href="/contact">
        Contact us
      </Link>
    </main>
  );
}
