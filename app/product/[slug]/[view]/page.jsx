export { generateMetadata } from "../page";

import { Product } from "@/features/product/Product";
import { ShellColors } from "@/features/product/ShellColors";
import { notFound } from "next/navigation";
import { products, productHref } from "@/lib/products";

export default async function Page({ params }) {
  const { slug, view } = await params;
  const product = products.find((item) => item.id === slug);
  if (
    slug !== "ridgeline-shell" ||
    !product ||
    !["colors", "medium", "on-body", "detail", "size-guide"].includes(view)
  )
    notFound();
  return (
    <>
      {view === "colors" ? (
        <ShellColors productHref={productHref(product)} />
      ) : (
        <Product product={product} view={view} />
      )}
    </>
  );
}
