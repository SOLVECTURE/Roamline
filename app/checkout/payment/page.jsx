export const metadata = {
  title: "Payment",
  robots: { index: false, follow: false },
};

import { Checkout } from "@/features/checkout/Checkout";
export default function Page() {
  return <Checkout step="payment" />;
}
