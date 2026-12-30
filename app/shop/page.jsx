import { metadataFor } from "@/lib/site";
export const metadata = metadataFor("Shop all", "/shop");

import { Catalog } from "@/features/catalog/Catalog";
export default function Page() {
  return <Catalog />;
}
