import type { Metadata } from "next";

import { Landing } from "@/components/landing/Landing";

export const metadata: Metadata = {
  title: { absolute: "Spendify · How much did you really receive?" },
  description:
    "Drop your bank statements. Spendify spots which bank each one is from, leaves out money you moved between your own accounts, and shows what you really received.",
};

export default function HomePage() {
  return <Landing />;
}
