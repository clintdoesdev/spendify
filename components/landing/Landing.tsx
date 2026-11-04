import Link from "next/link";
import { ArrowRight, FileDown, Landmark, Repeat, ShieldCheck, Upload } from "lucide-react";

import { LogoMark } from "@/components/shell/AppHeader";
import { BankAvatar, Container } from "@/components/ui/kit";

type Props = {
  /** A database is connected, so visitors can create accounts. */
  canSignUp: boolean;
  signedIn: boolean;
  /** Show the "account deleted" notice. */
  deleted: boolean;
};

const STEPS = [
  { icon: Landmark, title: "Add all your banks", body: "List every account you use: salary bank, wallets, business account." },
  { icon: Upload, title: "Import statements", body: "Upload a CSV statement or paste your bank alerts. Importing the same file twice is safe." },
  { icon: Repeat, title: "Ignore your own transfers", body: "Money you move between your own banks is matched and left out, so it never counts as income." },
];

const WHY = [
  { icon: Repeat, title: "Matches your transfers", body: "Same amount, leaving another of your banks within 2 days." },
  { icon: Landmark, title: "Every bank in one place", body: "Banks, wallets and business accounts together." },
  { icon: ShieldCheck, title: "Safe to re-import", body: "Overlapping statements never create duplicates." },
  { icon: FileDown, title: "Proof of income", body: "Download what was counted for a landlord or lender." },
];

const BARS = [38, 52, 44, 74, 58, 66, 46, 82];

export function Landing({ canSignUp, signedIn, deleted }: Props) {
  const primary = signedIn
    ? { href: "/overview", label: "Open app" }
    : canSignUp
      ? { href: "/login?mode=signup", label: "Create account" }
      : { href: "/overview", label: "Open demo" };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="bg-[radial-gradient(ellipse_90%_70%_at_50%_0%,#17602f_0%,#0b2e17_50%,#07140a_100%)]">
        <Container>
          <header className="flex h-[84px] items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5" aria-label="Spendify home">
              <LogoMark />
              <span className="text-[20px] font-black tracking-[-0.04em]">spendify</span>
            </Link>
            <nav className="hidden items-center gap-8 text-[15px] font-medium text-ink-soft md:flex">
              <a href="#why" className="hover:text-ink">Why Spendify</a>
              <a href="#how" className="hover:text-ink">How it works</a>
            </nav>
            <div className="flex items-center gap-2">
              {canSignUp && !signedIn && (
                <Link href="/login" className="rounded-full border border-brand/60 px-5 py-2.5 text-[15px] font-semibold text-brand hover:bg-brand/10">
                  Log in
                </Link>
              )}
              <Link href={primary.href} className="rounded-full bg-lime px-5 py-2.5 text-[15px] font-semibold text-forest hover:bg-lime-deep">
                {signedIn || !canSignUp ? primary.label : "Sign up"}
              </Link>
            </div>
          </header>

          {deleted && (
            <p className="mx-auto mt-2 w-fit rounded-full bg-brand-wash px-5 py-2 text-center text-[14px] text-ink-soft">
              Your account and all its data have been deleted.
            </p>
          )}

          <div className="mx-auto max-w-3xl pt-14 text-center sm:pt-20">
            <p className="mx-auto inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[13px] font-medium text-ink-soft ring-1 ring-white/10">
              <span className="rounded-full bg-lime px-2 py-0.5 text-[11px] font-bold text-forest">NEW</span>
              True Inflow across every bank
            </p>
            <h1 className="mt-7 text-[clamp(2.6rem,7vw,5rem)] leading-[1.02] font-semibold tracking-[-0.04em]">
              How much did you <span className="text-lime">really</span> receive?
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-[18px] leading-relaxed text-ink-soft">
              Your statements count every transfer between your own accounts as money in. Spendify removes them, so
              you see your true income over one year, two years or more.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={primary.href}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-lime px-7 text-[16px] font-semibold text-forest hover:bg-lime-deep"
              >
                {primary.label} <ArrowRight className="size-4" />
              </Link>
              <a href="#how" className="inline-flex h-12 items-center rounded-full border border-brand/60 px-7 text-[16px] font-semibold text-brand hover:bg-brand/10">
                See how it works
              </a>
            </div>
          </div>

          <HeroMock />
        </Container>
      </div>

      {/* Two audiences */}
      <section className="-mt-24 rounded-t-[40px] bg-cloud pt-40 pb-16 sm:-mt-32 sm:rounded-t-[56px] sm:pt-32 sm:pb-24">
        <Container>
          <h2 className="mx-auto max-w-2xl text-center text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.035em]">
            Count what is yours, leave out what is not.
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
            <Audience
              title="For salary earners"
              body="Your salary lands in one bank and you move part of it to another. Spendify counts the salary once."
              href={primary.href}
              cta={primary.label}
            >
              <MiniRow label="Salary · Sep" value="₦450,000" />
              <MiniRow label="To OPay (own account)" value="₦120,000" muted />
            </Audience>
            <Audience
              title="For freelancers and businesses"
              body="Invoices arrive in different banks and wallets. See one total for the year, with every payer listed."
              href={primary.href}
              cta={primary.label}
            >
              <MiniRow label="Design invoice" value="₦150,000" />
              <MiniRow label="Client payout" value="₦85,000" />
            </Audience>
          </div>
        </Container>
      </section>

      {/* Why */}
      <section id="why" className="py-16 sm:py-24">
        <Container>
          <p className="text-[14px] font-semibold text-brand">Why Spendify?</p>
          <h2 className="mt-3 max-w-2xl text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.035em]">
            One honest number for your income.
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map(({ icon: Icon, title, body }) => (
              <div key={title}>
                <span className="flex size-12 items-center justify-center rounded-full bg-lime text-forest">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 text-[18px] font-semibold">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section id="how" className="bg-cloud py-16 sm:py-24">
        <Container>
          <h2 className="max-w-2xl text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.035em]">
            Three steps to your real number.
          </h2>
          <ol className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className="rounded-[28px] bg-raised p-7 ring-1 ring-white/[0.05]">
                <span className="flex size-12 items-center justify-center rounded-full bg-lime text-forest">
                  <Icon className="size-5" />
                </span>
                <p className="mt-6 text-[13px] font-semibold tracking-[0.06em] text-ink-faint uppercase">Step {i + 1}</p>
                <h3 className="mt-1 text-[21px] font-semibold tracking-[-0.02em]">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Closing */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="rounded-[36px] bg-lime px-6 py-14 text-center text-forest sm:px-12 sm:py-20">
            <h2 className="mx-auto max-w-2xl text-[clamp(2rem,5vw,3.5rem)] leading-[1.02] font-bold tracking-[-0.04em]">
              Stop guessing. Start counting.
            </h2>
            <Link
              href={primary.href}
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-forest px-7 text-[16px] font-semibold text-white hover:bg-forest-deep"
            >
              {primary.label} <ArrowRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>

      <footer className="pb-10 text-center text-[14px] text-ink-faint">Spendify</footer>
    </div>
  );
}

/** A drawn preview of the True Inflow page. Example numbers only. */
function HeroMock() {
  return (
    <div className="relative mx-auto mt-14 max-w-4xl pb-28 sm:mt-20 sm:pb-36">
      <div className="rounded-[32px] bg-white/[0.06] p-3 ring-1 ring-white/10 backdrop-blur">
        <div className="grid gap-4 rounded-[24px] bg-canvas p-5 sm:grid-cols-[1.6fr_1fr] sm:p-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[14px] text-ink-faint">You actually received</p>
              <div className="flex gap-1 rounded-full bg-cloud p-1 text-[12px] font-semibold">
                <span className="rounded-full bg-lime px-3 py-1 text-forest">1 year</span>
                <span className="px-3 py-1 text-ink-faint">2 years</span>
                <span className="hidden px-3 py-1 text-ink-faint sm:inline">3 years</span>
              </div>
            </div>
            <p className="mt-2 text-[clamp(2.2rem,5vw,3.4rem)] leading-none font-bold tracking-[-0.04em] tabular-nums">₦1,585,000</p>
            <div className="mt-8 flex h-36 items-end gap-2.5 sm:gap-3">
              {BARS.map((h, i) => (
                <div
                  key={i}
                  className={
                    i === 3
                      ? "flex-1 rounded-t-full bg-lime"
                      : "flex-1 rounded-t-full bg-[repeating-linear-gradient(135deg,rgb(191_240_74/0.55)_0_3px,rgb(191_240_74/0.15)_3px_7px)]"
                  }
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="rounded-2xl bg-cloud p-4">
              <p className="text-[13px] text-ink-faint">Left out</p>
              <p className="mt-1 text-[24px] font-bold tracking-[-0.03em] tabular-nums">₦220,000</p>
              <p className="mt-1 text-[13px] text-ink-soft">Moved between your own banks</p>
            </div>
            <div className="rounded-2xl bg-cloud p-4">
              <p className="text-[13px] text-ink-faint">Counting money into</p>
              <div className="mt-3 flex gap-2">
                <span className="flex items-center gap-2 rounded-full bg-raised py-1 pr-3 pl-1 text-[13px] font-medium">
                  <BankAvatar account={{ institution: "GTBank" }} size={24} /> GTBank
                </span>
                <span className="flex items-center gap-2 rounded-full bg-raised py-1 pr-3 pl-1 text-[13px] font-medium">
                  <BankAvatar account={{ institution: "OPay" }} size={24} /> OPay
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-0 left-0 w-64 -rotate-6 rounded-[22px] bg-lime p-5 text-forest shadow-float sm:-left-6 sm:bottom-6">
        <p className="flex items-center gap-2 text-[13px] font-semibold">
          <Repeat className="size-4" /> Transfer matched
        </p>
        <p className="mt-3 text-[26px] leading-none font-bold tracking-[-0.03em]">₦120,000</p>
        <p className="mt-2 text-[13px] text-forest/70">GTBank → OPay · not income</p>
      </div>
    </div>
  );
}

function Audience({
  title,
  body,
  href,
  cta,
  children,
}: {
  title: string;
  body: string;
  href: string;
  cta: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col rounded-[32px] bg-forest p-8 text-center ring-1 ring-white/[0.06] sm:p-10">
      <h3 className="text-[24px] font-semibold tracking-[-0.02em] text-lime">{title}</h3>
      <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-forest-soft">{body}</p>
      <Link href={href} className="mx-auto mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-lime px-5 text-[14px] font-semibold text-forest hover:bg-lime-deep">
        {cta} <ArrowRight className="size-3.5" />
      </Link>
      <div className="mx-auto mt-10 w-full max-w-sm space-y-2.5 text-left">{children}</div>
    </div>
  );
}

function MiniRow({ label, value, muted }: { label: string; value: string; muted?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl bg-white/[0.08] px-4 py-3.5 text-[15px]">
      <span className="text-white/90">{label}</span>
      <span className={muted ? "font-semibold text-forest-soft line-through tabular-nums" : "font-semibold text-lime tabular-nums"}>{value}</span>
    </div>
  );
}
