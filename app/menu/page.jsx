export const metadata = {
  title: "Menu",
  robots: { index: false, follow: false },
};

import { ExploreMenu } from "@/features/info/ExploreMenu";
export default function Page() {
  return <ExploreMenu />;
}
