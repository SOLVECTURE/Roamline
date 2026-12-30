import { metadataFor } from "@/lib/site";
export const metadata = metadataFor("Under $150", "/shop/under-150");

import { Catalog } from "@/features/catalog/Catalog";
export default function Page() {
  return <Catalog section="under-150" />;
}
