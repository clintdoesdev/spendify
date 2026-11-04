import "@fontsource-variable/inter";
import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Spendify", template: "%s · Spendify" },
  description: "See what you really received across all your banks, without counting transfers between your own accounts.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG">
      <body>{children}</body>
    </html>
  );
}
