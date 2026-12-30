import Link from "next/link";

export const metadata = {
  title: "Design",
  robots: { index: false, follow: false },
};
import screens from "@/screens.json";
export default function DesignIndex() {
  return (
    <main className="wrap">
      <h1>Design reference</h1>
      <ol>
        {screens.map((screen) => (
          <li key={screen.id}>
            <Link href={"/design/" + screen.id}>
              Frame {screen.id} · {screen.lines[2] || screen.lines[1]}
            </Link>
          </li>
        ))}
      </ol>
      <Link href="/">Back to storefront</Link>
    </main>
  );
}
