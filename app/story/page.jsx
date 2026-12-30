import { metadataFor } from "@/lib/site";
export const metadata = metadataFor("Story", "/story");

import { OurStory } from "@/features/info/OurStory";
export default function Page() {
  return <OurStory />;
}
