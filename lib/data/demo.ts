import { AS_OF, OWN_NAMES, bankAccounts, statementLines } from "@/lib/inflow/mockStatements";

import type { Workspace } from "./types";

/** Sample data, used when no database is connected. */
export function demoWorkspace(): Workspace {
  return {
    mode: "demo",
    viewer: { email: "demo@spendify.app", name: "Demo", initials: "DM" },
    asOf: AS_OF,
    accounts: bankAccounts,
    lines: statementLines,
    prefs: { ownNames: OWN_NAMES, countedReasons: [], overrides: {} },
  };
}
