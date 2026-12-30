export const metadata = {
  title: "Addresses",
  robots: { index: false, follow: false },
};

import { Account } from "@/features/account/Account";
export default function Page() {
  return <Account section="addresses" />;
}
