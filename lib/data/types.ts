import type { InflowPrefs } from "@/lib/finance/analyze";
import type { BankAccount, StatementLine } from "@/lib/inflow/types";

export type Viewer = { email: string; name: string; initials: string };

/** Everything a page needs about the signed-in user (or the demo user). Amounts in naira. */
export type Workspace = {
  mode: "demo" | "live";
  viewer: Viewer;
  /** "Today" for all calculations, YYYY-MM-DD. Fixed in demo mode so sample data stays current. */
  asOf: string;
  accounts: BankAccount[];
  lines: StatementLine[];
  prefs: InflowPrefs;
};
