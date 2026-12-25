import type { Metadata } from "next";

import { ResultsView } from "@/components/statements/ResultsView";

export const metadata: Metadata = { title: "Your statements" };

export default function ResultsPage() {
  return <ResultsView />;
}
