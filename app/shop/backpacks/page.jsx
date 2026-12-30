import { metadataFor } from "@/lib/site";
export const metadata = metadataFor("Backpacks", "/shop/backpacks");

import { Catalog } from "@/features/catalog/Catalog";
export default function Page() {
  return <Catalog section="backpacks" />;
}
