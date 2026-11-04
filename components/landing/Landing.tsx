import Link from "next/link";
import { ArrowRight, Landmark, Repeat, Upload } from "lucide-react";

import { LogoMark } from "@/components/shell/AppHeader";
import { Container, Eyebrow } from "@/components/ui/kit";

type Props = {
  /** A database is connected, so visitors can create accounts. */
  canSignUp: boolean;
  signedIn: boolean;
  /** Show the "account deleted" notice. */
  deleted: boolean;
};

const FEATURES = [
  {
    icon: Landmark,
    title: "Add all your banks",
    body: "List every account you use: salary bank, wallets, business account.",
  },
  {
    icon: Upload,
    title: "Import statements",
    body: "Upload a CSV statement or paste your bank alerts. Importing the same file twice is safe.",
  },
  {
    icon: Repeat,
    title: "Ignore your own transfers",
    body: "Money you move between your own banks is matched and left out, so it is never counted as income.",
  },
];

export function Landing({ canSignUp, signedIn, deleted }: Props) {
  const primary = signedIn ? { href: "/overview", label: "Open app" } : canSignUp ? { href: "/login?mode=signup", label: "Sign up" } : { href: "/overview", label: "Open demo" };

  return (
    <div className="min-h-screen">
      <header className="border-b border-hairline">
        <Container className="flex h-[68px] items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Spendify home">
            <LogoMark />
            <span className="text-[20px] font-black tracking-[-0.04em]">spendify</span>
          </Link>
          <div className="flex items-center gap-2">
            {canSignUp && !signedIn && (
              <Link href="/login" className="rounded-full px-4 py-2 text-[15px] font-semibold text-ink-soft hover:bg-cloud">
                Log in
              </Link>
            )}
            <Link href={primary.href} className="rounded-full bg-lime px-5 py-2.5 text-[15px] font-semibold text-forest hover:bg-lime-deep">
              {primary.label}
            </Link>
          </div>
        </Container>
      </header>

      {deleted && (
        <p className="bg-brand-wash px-4 py-3 text-center text-[14px] text-ink-soft">
          Your account and all its data have been deleted.
        </p>
      )}

      <main>
        <Container className="pt-16 pb-20 sm:pt-24 sm:pb-28">
          <Eyebrow>Money tracker for Nigeria</Eyebrow>
          <h1 className="display mt-5 max-w-4xl text-[clamp(3rem,9vw,6.5rem)] uppercase">
            How much did you <span className="text-brand">really</span> receive?
          </h1>
          <p className="mt-8 max-w-2xl text-[19px] leading-relaxed text-ink-soft">
            Your bank statements count every transfer between your own accounts as money in. Spendify finds those
            transfers and removes them, so you see your true income over one year, two years or more.
          </p>
          <div className="mt-10">
            <Link
              href={primary.href}
              className="inline-flex h-14 items-center gap-2 rounded-full bg-lime px-8 text-[17px] font-semibold text-forest hover:bg-lime-deep"
            >
              {primary.label} <ArrowRight className="size-5" />
            </Link>
          </div>
        </Container>

        <section className="bg-cloud py-16 sm:py-24">
          <Container>
            <h2 className="display max-w-2xl text-[clamp(2rem,5vw,3.5rem)] uppercase">How it works</h2>
            <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
              {FEATURES.map(({ icon: Icon, title, body }, i) => (
                <li key={title} className="rounded-[28px] bg-canvas p-7">
                  <span className="flex size-12 items-center justify-center rounded-full bg-lime text-forest">
                    <Icon className="size-5" />
                  </span>
                  <p className="mt-6 text-[13px] font-semibold tracking-[0.06em] text-ink-faint uppercase">Step {i + 1}</p>
                  <h3 className="mt-1 text-[22px] font-bold tracking-[-0.02em]">{title}</h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">{body}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section className="bg-forest py-16 text-white sm:py-24">
          <Container>
            <h2 className="display max-w-3xl text-[clamp(2rem,5vw,3.5rem)] text-lime uppercase">
              Your real number, with proof.
            </h2>
            <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-forest-soft">
              Every naira that was counted or left out comes with a reason, such as &ldquo;moved between your own
              accounts&rdquo;. You can change any decision, and the total updates.
            </p>
          </Container>
        </section>
      </main>

      <footer className="py-8 text-center text-[14px] text-ink-faint">Spendify</footer>
    </div>
  );
}
