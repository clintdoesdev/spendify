"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";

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
  const { accounts, lines, prefs, asOf } = workspace;
  const analysis = useMemo(() => analyze(lines, accounts, prefs), [lines, accounts, prefs]);
  const months = useMemo(() => lastMonths(asOf, 12), [asOf]);
  const flows = useMemo(() => monthlyFlows(analysis, months), [analysis, months]);
  const [month, setMonth] = useState(months[months.length - 1]);

  const flow = flows.find((f) => f.month === month) ?? flows[flows.length - 1];
  const kept = flow.received - flow.spent;
  const categories = useMemo(() => spendingByCategory(analysis, month).slice(0, 6), [analysis, month]);

  return (
    <Container className="space-y-6 pt-10 sm:pt-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow>Overview</Eyebrow>
          <h1 className="mt-3 text-[36px] leading-[1.05] font-black tracking-[-0.03em] sm:text-[48px]">
            {monthLabel(month, true)}
          </h1>
        </div>
        <SelectField label="Month" hideLabel className="w-full sm:w-60" value={month} onChange={(e) => setMonth(e.target.value)}>
          {[...months].reverse().map((m) => (
            <option key={m} value={m}>
              {monthLabel(m, true)}
            </option>
          ))}
        </SelectField>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Stat label="Received" value={formatNaira(flow.received)} />
        <Stat label="Spent" value={formatNaira(flow.spent)} />
        <Stat label={kept >= 0 ? "Kept" : "Overspent"} value={formatNaira(Math.abs(kept))} negative={kept < 0} />
      </div>
      <p className="text-[14px] text-ink-faint">Transfers between your own banks are left out of both received and spent.</p>

      <Card>
        <CardTitle title="Received vs spent" subtitle="The last 12 months. Click a bar to pick that month." />
        <div className="-mx-2 mt-4">
          <FlowChart data={flows} selected={month} onSelect={setMonth} />
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardTitle title="Where it went" subtitle={`Top spending in ${monthLabel(month, true)}`} />
          {categories.length === 0 ? (
            <p className="mt-6 text-[15px] text-ink-soft">No spending recorded this month.</p>
          ) : (
            <ul className="mt-6 space-y-4">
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

        <section className="flex flex-col justify-between rounded-[24px] bg-forest p-6 text-white sm:rounded-[28px] sm:p-8">
          <div>
            <Eyebrow onForest>True Inflow</Eyebrow>
            <h2 className="mt-4 text-[28px] leading-tight font-black tracking-[-0.03em] text-lime sm:text-[34px]">
              How much did you really receive?
            </h2>
            <p className="mt-3 text-[16px] text-forest-soft">
              Pick any span, from one year to five. Money you moved between your own banks is not counted.
            </p>
          </div>
          <Link
            href="/inflow"
            className="mt-8 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-lime px-6 text-[16px] font-semibold text-forest hover:bg-lime-deep"
          >
            Open True Inflow <ArrowRight className="size-4" />
          </Link>
        </section>
      </div>
    </Container>
  );
}

function Stat({ label, value, negative }: { label: string; value: string; negative?: boolean }) {
  return (
    <Card as="div">
      <p className="text-[14px] text-ink-faint">{label}</p>
      <p
        className={cn(
          "mt-2 text-[28px] leading-none font-black tracking-[-0.03em] tabular-nums sm:text-[32px]",
          negative ? "text-loss" : "text-ink"
        )}
      >
        {value}
      </p>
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
