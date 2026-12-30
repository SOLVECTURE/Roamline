import { metadataFor } from "@/lib/site";
export const metadata = metadataFor("Apparel", "/shop/apparel");

import { Catalog } from "@/features/catalog/Catalog";
export default function Page() {
  return <Catalog section="apparel" />;
}
