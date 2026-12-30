export const metadata = {
  title: "Orders",
  robots: { index: false, follow: false },
};

import { Account } from "@/features/account/Account";
export default function Page() {
  return <Account section="orders" />;
}
