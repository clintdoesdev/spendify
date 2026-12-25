import Link from "next/link";
import { ArrowRight, Bell, CandyCane, FileDown, Gift, Landmark, Repeat, ShieldCheck, Snowflake, Star, TreePine, Upload } from "lucide-react";

import { SeasonIcon, Sleigh, SnowyGround, StringLights } from "@/components/season/Decor";
import { DropZone } from "@/components/statements/DropZone";
import { Container } from "@/components/ui/kit";
import { LogoMark } from "@/components/ui/LogoMark";

const STEPS = [
  { icon: Upload, festive: Gift, title: "Drop your statements", body: "Export a CSV statement from each bank or wallet you use and drop them all in. No sign-up." },
  { icon: Landmark, festive: Star, title: "We spot each bank", body: "The bank and account number are read from the statement header or the file name. You can correct them." },
  { icon: Repeat, festive: Snowflake, title: "Your own transfers drop out", body: "Money that left one of your statements and landed in another is matched and not counted as income." },
];

const WHY = [
  { icon: Repeat, festive: CandyCane, title: "Matches your transfers", body: "Same amount, leaving another of your banks within 2 days." },
  { icon: Landmark, festive: Bell, title: "Counted once", body: "A transaction in two overlapping statements is kept once: the first copy." },
  { icon: ShieldCheck, festive: TreePine, title: "Stays on your device", body: "Statements are read in your browser and never uploaded." },
  { icon: FileDown, festive: Gift, title: "Proof of income", body: "Download what was counted for a landlord or lender." },
];

export function Landing() {
  return (
    <div id="top" className="min-h-screen">
      {/* Hero */}
      <div className="relative overflow-hidden bg-(image:--hero)">
        <StringLights />
        <Sleigh />
        <SnowyGround />
        <Container className="relative">
          <header className="flex h-[84px] items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5" aria-label="Spendify home">
              <LogoMark />
              <span className="text-[20px] font-black tracking-[-0.04em]">spendify</span>
            </Link>
            <nav className="hidden items-center gap-8 text-[15px] font-medium text-ink-soft md:flex">
              <a href="#why" className="hover:text-ink">Why Spendify</a>
              <a href="#how" className="hover:text-ink">How it works</a>
            </nav>
            <Link href="/results" className="rounded-full border border-brand/60 px-5 py-2.5 text-[15px] font-semibold text-brand hover:bg-brand/10">
              My results
            </Link>
          </header>

          <div className="mx-auto max-w-3xl pt-12 text-center sm:pt-16">
            <p className="mx-auto inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[13px] font-medium text-ink-soft ring-1 ring-white/10">
              <span className="rounded-full bg-lime px-2 py-0.5 text-[11px] font-bold text-forest">
                <span className="xmas-hide">FREE</span>
                <span className="xmas-only">MERRY CHRISTMAS</span>
              </span>
              No sign-up · nothing uploaded
            </p>
            <h1 className="mt-7 text-[clamp(2.6rem,7vw,5rem)] leading-[1.02] font-semibold tracking-[-0.04em]">
              How much did you <span className="text-lime">really</span> receive?
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-[18px] leading-relaxed text-ink-soft">
              Drop the statements from all your banks. Money you moved between them is left out, so you see your true
              income over one year, two years or more.
            </p>
          </div>

          <div className="relative mx-auto mt-10 max-w-3xl pb-28 sm:mt-12 sm:pb-36">
            <div className="candy-frame rounded-[32px] bg-white/[0.06] p-3 ring-1 ring-white/10 backdrop-blur">
              <DropZone goTo="/results" />
            </div>
          </div>
        </Container>
      </div>

      {/* Two audiences */}
      <section className="relative -mt-24 rounded-t-[40px] bg-cloud pt-24 pb-16 sm:-mt-32 sm:rounded-t-[56px] sm:pt-32 sm:pb-24">
        <Container>
          <h2 className="mx-auto max-w-2xl text-center text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.035em]">
            Count what is yours, leave out what is not.
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
            <Audience
              title="For salary earners"
              body="Your salary lands in one bank and you move part of it to another. Spendify counts the salary once."
              href="/results"
              cta="See my number"
            >
              <MiniRow label="Salary · Sep" value="₦450,000" />
              <MiniRow label="To OPay (own account)" value="₦120,000" muted />
            </Audience>
            <Audience
              title="For freelancers and businesses"
              body="Invoices arrive in different banks and wallets. See one total for the year, with every payer listed."
              href="/results"
              cta="See my number"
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
            {WHY.map(({ icon, festive, title, body }) => (
              <div key={title}>
                <span className="flex size-12 items-center justify-center rounded-full bg-lime text-forest">
                  <SeasonIcon usual={icon} festive={festive} className="xmas-swing size-5" />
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
            Three steps, no account.
          </h2>
          <ol className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {STEPS.map(({ icon, festive, title, body }, i) => (
              <li key={title} className="rounded-[28px] bg-raised p-7 ring-1 ring-white/[0.05]">
                <span className="flex size-12 items-center justify-center rounded-full bg-lime text-forest">
                  <SeasonIcon usual={icon} festive={festive} className="xmas-swing size-5" />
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
          <div className="snowcap rounded-[36px] bg-lime px-6 py-14 text-center text-forest sm:px-12 sm:py-20">
            <h2 className="mx-auto max-w-2xl text-[clamp(2rem,5vw,3.5rem)] leading-[1.02] font-bold tracking-[-0.04em]">
              Stop guessing. Start counting.
            </h2>
            <a
              href="#top"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-forest px-7 text-[16px] font-semibold text-white hover:bg-forest-deep"
            >
              Drop your statements <ArrowRight className="size-4" />
            </a>
          </div>
        </Container>
      </section>

      <footer className="pb-10 text-center text-[14px] text-ink-faint">
        Spendify<span className="xmas-only"> wishes you a Merry Christmas</span>
      </footer>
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
    <div className="flex flex-col snowcap rounded-[32px] bg-forest p-8 text-center ring-1 ring-white/[0.06] sm:p-10">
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
