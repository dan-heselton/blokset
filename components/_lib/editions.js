import { across, box, label } from "./folio.js";
import { pad } from "./themes.js";

export const controls = (kind, noun, total) => box("navigation", { base: { ...across, "align-items": "center", "justify-content": "flex-end" } }, [
  { tag: "div", key: "count", text: `01 / ${total}`, style: { base: label }, attrs: { [`data-blok-${kind}-count`]: "", "aria-live": "polite", "aria-atomic": "true" } },
  ...[["prev", "Previous", "←"], ["next", "Next", "→"]].map(([key, verb, text]) => ({
    tag: "div", key, text, attrs: { [`data-blok-${kind}-${key}`]: "", "aria-label": `${verb} ${noun}` },
    style: { base: { ...pad("0.625rem"), width: "2.75rem", "text-align": "center", "font-size": "1.25rem", cursor: "pointer" } },
  })),
]);
