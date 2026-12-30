import Link from "next/link";
import { navigation, footer } from "@/lib/navigation";
export function ExploreMenu() {
  return (
    <main className="wrap narrow">
      <h1>Explore</h1>
      <nav className="stack">
        {[...navigation, ...footer.slice(1, 5)].map(([label, href]) => (
          <Link className="outline" key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>
    </main>
  );
}
