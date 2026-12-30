import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/products";
import { ProductGrid } from "@/features/catalog/ProductGrid";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { CategoryGrid } from "./CategoryGrid";
import { Hero } from "./Hero";
import { StoryTeaser } from "./StoryTeaser";
export function Home() {
  return (
    <main>
      <Hero />
      <RevealGroup className="wrap homeWrap" selector=".section">
        <CategoryGrid />
        <div className="row section">
          <h2>The trail edit</h2>
          <Link className="more" href="/shop">
            All gear <ArrowRight />
          </Link>
        </div>
        <ProductGrid
          products={[products[0], products[2], products[1], products[4]]}
          four
        />
      </RevealGroup>
      <StoryTeaser />
    </main>
  );
}
