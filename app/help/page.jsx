import { metadataFor } from "@/lib/site";
export const metadata = metadataFor("Help", "/help");

import { CustomerSupport } from "@/features/info/CustomerSupport";
export default function Page() {
  return <CustomerSupport />;
}
