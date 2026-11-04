"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { signOutAction } from "@/app/actions";
import { Container } from "@/components/ui/kit";
import type { Viewer } from "@/lib/data/types";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/overview", label: "Overview" },
  { href: "/inflow", label: "True Inflow" },
  { href: "/accounts", label: "Banks" },
  { href: "/import", label: "Import" },
];

export function AppHeader({ viewer, mode }: { viewer: Viewer; mode: "demo" | "live" }) {
  const pathname = usePathname();
  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-30 border-b border-hairline bg-canvas">
      {mode === "demo" && (
        <p className="bg-brand-wash px-4 py-2 text-center text-[13px] text-ink-soft">
          Demo mode: sample data, nothing is saved. Set DATABASE_URL to use your own.
        </p>
      )}
      <Container className="flex h-[68px] items-center justify-between gap-4">
        <Link href="/overview" className="flex items-center gap-2.5" aria-label="Spendify overview">
          <LogoMark />
          <span className="hidden text-[20px] font-black tracking-[-0.04em] text-ink sm:inline">spendify</span>
        </Link>

        <nav aria-label="Main" className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none]">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "shrink-0 rounded-full px-3.5 py-2 text-[15px] font-semibold whitespace-nowrap transition-colors",
                isActive(item.href) ? "bg-ink text-canvas" : "text-ink-soft hover:bg-cloud hover:text-ink"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {mode === "live" ? (
          <form action={signOutAction} className="shrink-0">
            <button
              type="submit"
              title={viewer.email}
              className="h-10 rounded-full bg-cloud px-4 text-[15px] font-semibold text-ink transition-colors hover:bg-hairline"
            >
              Sign out
            </button>
          </form>
        ) : (
          <span className="w-10 shrink-0" />
        )}
      </Container>
    </header>
  );
}

export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <span
      aria-hidden
      className="relative flex items-center justify-center overflow-hidden rounded-[11px] bg-lime text-forest"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 24 24" className="size-[62%]" fill="none">
        <path d="M17.5 6.5c-1.2-1.3-3-2-5.2-2-3.2 0-5.3 1.6-5.3 3.9 0 5.3 10.9 2.7 10.9 7.7 0 2.4-2.3 4-5.6 4-2.5 0-4.6-.9-5.9-2.6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </span>
  );
}
