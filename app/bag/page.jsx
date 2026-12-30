export const metadata = {
  title: "Bag",
  robots: { index: false, follow: false },
};

import { Bag } from "@/features/bag/Bag";
export default function Page() {
  return <Bag />;
}
