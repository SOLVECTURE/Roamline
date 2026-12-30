export const metadata = {
  title: "Confirmation",
  robots: { index: false, follow: false },
};

import { Checkout } from "@/features/checkout/Checkout";
export default function Page() {
  return <Checkout step="confirmation" />;
}
