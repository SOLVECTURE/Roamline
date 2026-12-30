const methods = [
  ["standard", "Standard　·　3–5 business days"],
  ["express", "Express　·　1–2 business days"],
];

export function ShippingOptions({ method, setMethod, subtotal }) {
  return (
    <>
      <h2 className="subhead">Shipping method</h2>
      <div className="stack">
        {methods.map(([value, name]) => (
          <label className="price" key={value}>
            <span>
              <input
                type="radio"
                name="shipping"
                checked={method === value}
                onChange={() => setMethod(value)}
              />{" "}
              {name}
            </span>
            <b>
              {value === "express" ? "$18" : subtotal >= 100 ? "Free" : "$8"}
            </b>
          </label>
        ))}
      </div>
    </>
  );
}
