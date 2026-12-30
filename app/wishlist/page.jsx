export const metadata = {
  title: "Wishlist",
  robots: { index: false, follow: false },
};

import { Wishlist } from "@/features/wishlist/Wishlist";
export default function Page() {
  return <Wishlist />;
}
