export const metadata = {
  title: "Inbox",
  robots: { index: false, follow: false },
};

import { CustomerForm } from "@/features/forms/CustomerForm";
export default function Page() {
  return <CustomerForm page="auth" section="inbox" />;
}
