export const metadata = {
  title: "Received",
  robots: { index: false, follow: false },
};

import { CustomerForm } from "@/features/forms/CustomerForm";
export default function Page() {
  return <CustomerForm page="contact" section="received" />;
}
