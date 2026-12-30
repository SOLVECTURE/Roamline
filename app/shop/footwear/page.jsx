import { metadataFor } from "@/lib/site";
export const metadata = metadataFor("Footwear", "/shop/footwear");

import { Catalog } from "@/features/catalog/Catalog";
export default function Page() {
  return <Catalog section="footwear" />;
}
