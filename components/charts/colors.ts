import { useChristmas } from "@/components/season/season";

/** Chart colours. SVG attributes can't use CSS variables, so they live here (same values as globals.css). */
const usual = {
  brand: "#bff04a",
  context: "#254a2d",
  ink: "#f2f7ee",
  "ink-faint": "#8fa592",
  pebble: "#5d7f64",
  spent: "#5d7f64",
  hairline: "#1d3f26",
  cloud: "#0d2412",
  raised: "#133019",
  gain: "#8be28f",
  loss: "#ff8f8f",
};

/** Same values as christmas.css: green for received, red for spent. */
const christmas: typeof usual = {
  ...usual,
  brand: "#5fd483",
  spent: "#e5484d",
  context: "#2a5f3a",
  hairline: "#20502f",
  cloud: "#0a2916",
  raised: "#11381f",
};

export function useChartColors() {
  return useChristmas() ? christmas : usual;
}
