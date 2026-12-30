import { Product } from "@/features/product/Product";
import { notFound } from "next/navigation";
import { products, productHref } from "@/lib/products";
import { origin, metadataFor } from "@/lib/site";
export async function generateMetadata({ params }) {
  const { slug } = await params,
    p = products.find((x) => x.id === slug);
  if (!p) notFound();
  return metadataFor(p.name, productHref(p), p.description, p.image);
}
export default async function Page({ params }) {
  const { slug } = await params,
    p = products.find((x) => x.id === slug);
  if (!p) notFound();
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: p.photos.map((x) => new URL(x, origin).href),
    sku: p.id,
    brand: { "@type": "Brand", name: "Roamline" },
    offers: {
      "@type": "Offer",
      url: new URL(productHref(p), origin).href,
      priceCurrency: "USD",
      price: p.price,
      availability: "https://schema.org/InStock",
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(data).replace(/</g, "\\u003c"),
        }}
      />
      <Product key={slug} product={p} />
    </>
  );
}
