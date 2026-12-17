import { displayType, heading } from "./editorial.js";

export const grid = (columns, gap = "4%", extra = {}) => ({
  base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "2rem", "column-gap": gap, ...extra },
  md: { "grid-template-columns": columns },
});

export const title = (options = {}) => heading({ type: displayType, size: ["2.5rem", "3.75rem", "4.75rem"], ...options });
export const caption = displayType({ "font-size": "0.875rem", "line-height": "1.4", "letter-spacing": "0" });
export const mark = (key, base) => ({ tag: "div", key, decorative: true, style: { base } });
