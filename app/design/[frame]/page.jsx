import Link from "next/link";

export const metadata = {
  title: "[frame]",
  robots: { index: false, follow: false },
};
import { notFound } from "next/navigation";
import screens from "@/screens.json";
import { implementationHref } from "@/lib/frames";
export default async function DesignFrame({ params }) {
  const { frame } = await params;
  const id = Number(frame);
  const screen = screens[id - 1];
  if (!screen || !/^\d+$/.test(frame)) notFound();
  return (
    <main className="reference">
      <nav>
        <Link href="/design">All 65 frames</Link>
        {id > 1 && <Link href={"/design/" + (id - 1)}>Previous</Link>}
        <strong>{id} / 65</strong>
        {id < 65 && <Link href={"/design/" + (id + 1)}>Next</Link>}
        <Link href={implementationHref(id)}>Open implementation</Link>
      </nav>
      <img
        src={"/design/screen-" + String(id).padStart(2, "0") + ".jpg"}
        width={screen.width}
        height={screen.height}
        alt={screen.lines.slice(1, 4).join(" — ")}
      />
    </main>
  );
}
