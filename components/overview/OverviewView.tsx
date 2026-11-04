"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowDownLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import { Card, CardTitle, Container, Eyebrow, SelectField } from "@/components/ui/kit";
import type { Workspace } from "@/lib/data/types";
import { analyze, lastMonths, monthLabel, monthlyFlows, spendingByCategory } from "@/lib/finance/analyze";
import { formatNaira } from "@/lib/money";
import { cn } from "@/lib/utils";

const FlowChart = dynamic(() => import("@/components/charts/FlowChart").then((m) => m.FlowChart), {
  ssr: false,
  loading: () => <div className="h-[280px] rounded-2xl bg-sunken sm:h-[320px]" />,
});

export function OverviewView({ workspace }: { workspace: Workspace }) {
  if (workspace.accounts.length === 0 || workspace.lines.length === 0) return <Onboarding workspace={workspace} />;
  return <Overview workspace={workspace} />;
}

function Overview({ workspace }: { workspace: Workspace }) {
  const { accounts, lines, prefs, asOf, viewer } = workspace;
  const analysis = useMemo(() => analyze(lines, accounts, prefs), [lines, accounts, prefs]);
  const months = useMemo(() => lastMonths(asOf, 12), [asOf]);
  const flows = useMemo(() => monthlyFlows(analysis, months), [analysis, months]);
  // Open on the latest month that has any activity, so a new month with no data yet isn't a blank page.
  const [month, setMonth] = useState(() => [...flows].reverse().find((f) => f.received > 0 || f.spent > 0)?.month ?? months[months.length - 1]);

  const flow = flows.find((f) => f.month === month) ?? flows[flows.length - 1];
  const kept = flow.received - flow.spent;
  const keptRate = flow.received > 0 ? Math.max(0, Math.min(1, kept / flow.received)) : 0;
  const categories = useMemo(() => spendingByCategory(analysis, month).slice(0, 6), [analysis, month]);

  return (
    <Container className="space-y-4 pt-6 sm:pt-10">
      <div className="mb-4 flex flex-col gap-4 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-[34px] leading-[1.05] font-semibold tracking-[-0.035em] sm:text-[48px]">
          Welcome back, <span className="text-ink-faint">{viewer.name}</span>
        </h1>
        <SelectField label="Month" hideLabel className="w-full sm:w-56" value={month} onChange={(e) => setMonth(e.target.value)}>
          {[...months].reverse().map((m) => (
            <option key={m} value={m}>
              {monthLabel(m, true)}
            </option>
          ))}
        </SelectField>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-4">
          <section className="relative overflow-hidden rounded-[28px] bg-lime p-6 text-forest sm:p-7">
            <span aria-hidden className="absolute -top-16 -right-16 size-48 rounded-full bg-forest/10" />
            <span aria-hidden className="absolute -right-4 -bottom-20 size-44 rounded-full bg-forest/10" />
            <div className="relative">
              <p className="flex items-center gap-2 text-[14px] font-semibold">
                <ArrowDownLeft className="size-4" /> Received
              </p>
              <p className="mt-10 text-[34px] leading-none font-bold tracking-[-0.035em] tabular-nums sm:text-[38px]">
                {formatNaira(flow.received)}
              </p>
              <p className="mt-2 text-[14px] text-forest/70">{monthLabel(month, true)}</p>
            </div>
          </section>
          <Stat label="Spent" icon={<ArrowUpRight className="size-4" />} value={formatNaira(flow.spent)} />
        </div>

        <Card className="lg:row-span-1">
          <CardTitle title="Received vs spent" subtitle="Last 12 months. Click a bar to pick that month." />
          <div className="mt-4 flex gap-5 text-[14px] text-ink-soft">
            <span className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-brand" /> Received
            </span>
            <span className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-pebble" /> Spent
            </span>
          </div>
          <div className="-mx-2 mt-4">
            <FlowChart data={flows} selected={month} onSelect={setMonth} />
          </div>
        </Card>

        <div className="flex flex-col gap-4">
          <Card>
            <p className="text-[14px] text-ink-faint">{kept >= 0 ? "Kept this month" : "Overspent"}</p>
            <p
              className={cn(
                "mt-2 text-[32px] leading-none font-bold tracking-[-0.035em] tabular-nums",
                kept >= 0 ? "text-ink" : "text-loss"
              )}
            >
              {formatNaira(Math.abs(kept))}
            </p>
            <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-sunken">
              <div className="h-full rounded-full bg-brand" style={{ width: `${keptRate * 100}%` }} />
            </div>
            <p className="mt-2 text-[13px] text-ink-faint">{Math.round(keptRate * 100)}% of what you received</p>
          </Card>
          <section className="flex flex-1 flex-col justify-between rounded-[28px] bg-forest p-6 ring-1 ring-white/[0.06] sm:p-7">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.06em] text-lime uppercase">True Inflow</p>
              <p className="mt-3 text-[22px] leading-tight font-semibold tracking-[-0.02em]">
                How much did you really receive?
              </p>
              <p className="mt-2 text-[14px] text-forest-soft">Pick 1 to 5 years. Your own transfers are left out.</p>
            </div>
            <Link
              href="/inflow"
              className="mt-6 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-lime px-5 text-[15px] font-semibold text-forest hover:bg-lime-deep"
            >
              Open <ArrowRight className="size-4" />
            </Link>
          </section>
        </div>
      </div>

      <Card>
        <CardTitle title="Where it went" subtitle={`Top spending in ${monthLabel(month, true)}`} />
        {categories.length === 0 ? (
          <p className="mt-6 text-[15px] text-ink-soft">No spending recorded this month.</p>
        ) : (
          <ul className="mt-6 grid grid-cols-1 gap-x-10 gap-y-5 md:grid-cols-2">
            {categories.map(({ category, amount }) => (
              <li key={category}>
                <div className="flex justify-between gap-4 text-[15px]">
                  <span className="text-ink-soft">{category}</span>
                  <span className="font-semibold text-ink tabular-nums">{formatNaira(amount)}</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-sunken">
                  <div className="h-full rounded-full bg-brand" style={{ width: `${(amount / categories[0].amount) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </Container>
  );
}

function Stat({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <Card as="div">
      <p className="flex items-center gap-2 text-[14px] text-ink-faint">
        {icon} {label}
      </p>
      <p className="mt-4 text-[30px] leading-none font-bold tracking-[-0.035em] text-ink tabular-nums">{value}</p>
    </Card>
  );
}

function Onboarding({ workspace }: { workspace: Workspace }) {
  const hasAccounts = workspace.accounts.length > 0;
  const steps = [
    {
      done: hasAccounts,
      title: "Add your banks",
      body: "Every account you use: salary bank, wallets, business account. Transfers between them are ignored automatically.",
      href: "/accounts",
      cta: "Add a bank",
    },
    {
      done: workspace.lines.length > 0,
      title: "Import statements",
      body: "Upload a CSV statement or paste your debit and credit alerts. Re-importing never creates duplicates.",
      href: "/import",
      cta: "Import",
    },
    {
      done: false,
      title: "See your True Inflow",
      body: "What you actually received, where it went, and what you kept, across every bank.",
      href: "/inflow",
      cta: "Open True Inflow",
    },
  ];
  const next = steps.findIndex((s) => !s.done);

  return (
    <Container className="pt-10 sm:pt-14">
      <Eyebrow>Welcome</Eyebrow>
      <h1 className="mt-3 max-w-2xl text-[36px] leading-[1.05] font-bold tracking-[-0.025em] sm:text-[48px]">
        Let&apos;s see where your money really goes.
      </h1>
      <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step.title} className={cn("rounded-[28px] p-6 sm:p-8", i === next ? "bg-forest text-white" : "bg-cloud")}>
            <span
              className={cn(
                "flex size-9 items-center justify-center rounded-full text-[15px] font-semibold",
                step.done ? "bg-gain text-white" : i === next ? "bg-lime text-forest" : "bg-raised text-ink"
              )}
            >
              {step.done ? "✓" : i + 1}
            </span>
            <p className="mt-5 text-[20px] font-bold tracking-[-0.01em]">{step.title}</p>
            <p className={cn("mt-2 text-[15px] leading-relaxed", i === next ? "text-forest-soft" : "text-ink-soft")}>{step.body}</p>
            {i === next && (
              <Link
                href={step.href}
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-lime px-5 text-[15px] font-medium text-forest hover:bg-lime-deep"
              >
                {step.cta} <ArrowRight className="size-4" />
              </Link>
            )}
          </li>
        ))}
      </ol>
    </Container>
  );
}
