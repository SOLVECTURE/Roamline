import Link from "next/link";
export function PaymentForm({ delivery }) {
  return (
    <>
      <h1>Payment</h1>
      <div>
        <div className="panel">
          <h2 className="subhead">Credit or debit card</h2>
          <p>Demo payment · No charge will be made.</p>
          <label className="field">
            Card number
            <input readOnly value="••••  ••••  ••••  4242" />
          </label>
          <div className="field-pair">
            <label className="field">
              Expiry date
              <input readOnly value="08 / 29" />
            </label>
            <label className="field">
              Security code
              <input readOnly value="•••" />
            </label>
          </div>
          <label className="field">
            Name on card
            <input readOnly value={delivery.name || "Demo customer"} />
          </label>
          <p>Billing address matches delivery</p>
        </div>
        <Link href="/checkout/review" className="button rust full">
          Review order
        </Link>
      </div>
    </>
  );
}
