import { connection } from "next/server";
import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/manrope/index.css";
import "./style.css";
import { Suspense } from "react";
import StoreShell from "@/components/layout/StoreShell";
import { StoreIntro } from "@/components/layout/StoreIntro";
import { origin } from "@/lib/site";
export const metadata = {
  metadataBase: new URL(origin),
  title: {
    default: "Roamline | Portland outdoor gear",
    template: "%s | Roamline",
  },
  description:
    "Rain shells, trail shoes and daypacks for the walk from the streetcar to the ridge.",
  openGraph: { images: ["/field/portland.webp"] },
};
export default async function Layout({ children }) {
  await connection();
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.mode=localStorage.getItem('roam-theme')||'light'}catch{}",
          }}
        />
        <StoreIntro />
        <Suspense
          fallback={
            <div className="loading" role="status">
              Loading collection…
            </div>
          }
        >
          <StoreShell>{children}</StoreShell>
        </Suspense>
      </body>
    </html>
  );
}
