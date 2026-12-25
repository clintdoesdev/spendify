/**
 * When the Christmas theme shows, in the visitor's own time zone: 24 December 2026 up to and
 * including 31 December 2026. Outside it the site looks as it always does, with no redeploy needed.
 */
const START = [2026, 11, 24] as const;
const END = [2027, 0, 1] as const; // first moment it is off

export const SEASON_CHANGED = "spendify:season";
export const CELEBRATE = "spendify:celebrate";

export function isChristmas(now = new Date()) {
  return now >= new Date(...START) && now < new Date(...END);
}

export function msUntilOver(now = new Date()) {
  return new Date(...END).getTime() - now.getTime();
}

/** Runs in <head> before the first paint, so the theme never flashes in. */
export const seasonScript = `(function(){var n=new Date();if(n>=new Date(${START.join()})&&n<new Date(${END.join()}))document.documentElement.dataset.season="christmas"})()`;
