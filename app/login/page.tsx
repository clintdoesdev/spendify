import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { AuthForm } from "@/components/auth/AuthForm";
import { LogoMark } from "@/components/shell/AppHeader";
import { getCurrentUser } from "@/lib/auth/session";
import { isLiveMode } from "@/lib/env";

export const metadata: Metadata = { title: "Sign in" };
export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; mode?: string }>;
}) {
  const { next, mode } = await searchParams;
  const safeNext = next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\") ? next : "/overview";
  if (isLiveMode() && (await getCurrentUser())) redirect(safeNext);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[440px] flex-col justify-center px-5 py-12">
      <Link href="/" className="mb-10 flex items-center gap-2.5" aria-label="Spendify home">
        <LogoMark />
        <span className="text-[21px] font-black tracking-[-0.045em]">spendify</span>
      </Link>

      {isLiveMode() ? (
        <AuthForm next={safeNext} initialMode={mode === "signup" ? "signup" : "signin"} />
      ) : (
        <div className="space-y-5 rounded-[24px] bg-cloud p-6">
          <h1 className="text-[40px] leading-[0.95] font-black tracking-[-0.04em] text-ink">Welcome.</h1>
          <p className="text-[15px] leading-relaxed text-ink-soft">
            Spendify is running in <span className="font-semibold text-ink">demo mode</span>, so there&apos;s no login. Set{" "}
            <span className="font-mono text-[13px]">DATABASE_URL</span> to turn on accounts.
          </p>
          <Link
            href="/overview"
            className="inline-flex h-12 w-full items-center justify-center rounded-full bg-lime text-[16px] font-semibold text-forest hover:bg-lime-deep"
          >
            Explore the demo
          </Link>
        </div>
      )}
    </main>
  );
}
