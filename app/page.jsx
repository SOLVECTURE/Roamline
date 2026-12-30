import { metadataFor } from "@/lib/site";
export const metadata = metadataFor("Outdoor gear for Portland", "/");

import { Home } from "@/features/home/Home";
export default function Page() {
  return (
    <>
      <link
        rel="preload"
        href="/field/mobile.avif"
        as="image"
        media="(max-width: 700px)"
        type="image/avif"
        fetchPriority="high"
      />
      <Home />
    </>
  );
}
