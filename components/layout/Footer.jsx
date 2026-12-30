import Link from "next/link";
import { Sun, Moon } from "lucide-react";
import { Brand } from "./Header";
import { usePanels } from "./StoreShell";
import { footer } from "@/lib/navigation";
export function Footer() {
  const { theme, flip } = usePanels();
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <Brand />
          <p>Portland, Oregon</p>
          <button className="choices" onClick={flip}>
            {theme === "dark" ? <Sun /> : <Moon />}Switch to{" "}
            {theme === "dark" ? "light" : "dark"}
          </button>
        </div>
        {[footer.slice(0, 3), footer.slice(3)].map((links, i) => (
          <nav key={i} aria-label={i ? "Support" : "Store"}>
            {links.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
      <div className="row footer-end">
        <small>Roamline · Concept store</small>
        <small>US / USD</small>
      </div>
    </footer>
  );
}
