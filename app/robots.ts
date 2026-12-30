import { origin } from "@/lib/site";
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/design",
        "/checkout",
        "/account",
        "/auth",
        "/bag",
        "/wishlist",
      ],
    },
    sitemap: origin + "/sitemap.xml",
  };
}
