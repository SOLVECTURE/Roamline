import { metadataFor } from "@/lib/site";
export const metadata = metadataFor("Accessories", "/shop/accessories");

import { Catalog } from "@/features/catalog/Catalog";
export default function Page() {
  return <Catalog section="accessories" />;
}
