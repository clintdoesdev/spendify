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
    <header className="sticky top-0 z-30 bg-canvas/85 backdrop-blur-xl">
      {mode === "demo" && (
        <p className="bg-brand-wash px-4 py-2 text-center text-[13px] text-ink-soft">
          Demo mode: sample data, nothing is saved. Set DATABASE_URL to use your own.
        </p>
      )}
      <Container className="flex flex-wrap items-center justify-between gap-3 py-3 sm:h-[76px] sm:flex-nowrap sm:py-0">
        <Link href="/overview" className="flex shrink-0 items-center gap-2.5" aria-label="Spendify overview">
          <LogoMark />
          <span className="hidden text-[20px] font-black tracking-[-0.04em] text-ink md:inline">spendify</span>
        </Link>

        <nav
          aria-label="Main"
          className="order-3 flex w-full min-w-0 items-center gap-1 overflow-x-auto rounded-full bg-cloud p-1.5 ring-1 ring-white/[0.06] [scrollbar-width:none] sm:order-none sm:w-auto"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "flex-1 shrink-0 rounded-full px-3 py-2 text-center text-[14px] font-semibold whitespace-nowrap transition-colors sm:flex-none sm:px-4 sm:text-[15px]",
                isActive(item.href) ? "bg-lime text-forest" : "text-ink-soft hover:bg-raised hover:text-ink"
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
              className="flex h-11 items-center gap-2 rounded-full bg-cloud pr-4 pl-1.5 text-[15px] font-semibold text-ink ring-1 ring-white/[0.06] transition-colors hover:bg-raised"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-lime text-[13px] font-bold text-forest">
                {viewer.initials}
              </span>
              <span className="hidden sm:inline">Sign out</span>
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
