const stages = ["delivery", "payment", "review"];
export function CheckoutProgress({ step }) {
  return (
    <nav className="steps" aria-label="Checkout progress">
      {stages.map((name, i) => (
        <span key={name} aria-current={name === step ? "step" : undefined}>
          {i + 1}　{name}
        </span>
      ))}
    </nav>
  );
}
