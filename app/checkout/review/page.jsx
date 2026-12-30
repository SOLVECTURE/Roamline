export const metadata = {
  title: "Review",
  robots: { index: false, follow: false },
};

import { Checkout } from "@/features/checkout/Checkout";
export default function Page() {
  return <Checkout step="review" />;
}
