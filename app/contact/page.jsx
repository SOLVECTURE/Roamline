import { metadataFor } from "@/lib/site";
export const metadata = metadataFor("Contact", "/contact");

import { CustomerForm } from "@/features/forms/CustomerForm";
export default function Page() {
  return <CustomerForm page="contact" />;
}
