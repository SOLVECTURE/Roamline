export const metadata = {
  title: "Search",
  robots: { index: false, follow: false },
};

import { Search } from "@/features/search/Search";
export default async function Page({ searchParams }) {
  const query = await searchParams;

  return <Search query={query} />;
}
