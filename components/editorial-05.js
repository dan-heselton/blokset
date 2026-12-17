// Minimal statement with centered text and generous spacing.
import { themeBase, themeVariant } from "./_lib/themes.js";
import { HEADER_THEME, header, headerProps, shell } from "./_lib/blocks.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  ...HEADER_THEME,
};
const t = (key) => themeBase("light", THEME[key]);

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-05",
  prefix: "editorial5",
  name: "Statement / Centered",
  category: "editorial",
  description: "A minimal statement with centered text and generous spacing, like a manifesto or dedication.",

  props: {
    ...headerProps({
      eyebrow: "",
      heading: "Good design is as little design as possible",
      description: "Less, but better.",
    }),
    showSubtext: { type: "boolean", default: true },
    subtext: { type: "text", default: "Dieter Rams" },
    showNote: { type: "boolean", default: true },
    note: { type: "text", default: "This principle guides every decision: in type, in layout, in motion. The goal is clarity, not decoration. When nothing can be removed without breaking the whole, the design is complete." },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark", "accent"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.1, targets: ["eyebrow", "heading", "description", "subtext", "note"] },
  },

  tree: {
    role: "section",
    style: { base: t("section") },
    children: [
      shell({
        tag: "div", key: "component",
        style: { base: { display: "flex", "flex-direction": "column", "align-items": "center", "row-gap": "2rem", "text-align": "center" } },
        children: [
          header({ t, layout: "stack", align: "center" }),
          {
            tag: "div", key: "subtext", bind: "subtext", if: "showSubtext",
            style: { base: { "font-family": "token(font-serif)", "font-size": "1.25rem", "font-style": "italic", "line-height": "1.4", "font-weight": "500" } },
          },
          {
            tag: "div", key: "note", if: "showNote",
            style: { base: { "max-width": "32rem", display: "flex", "flex-direction": "column", "row-gap": "1rem" } },
            children: [
              { tag: "p", key: "note-text", bind: "note", style: { base: { "margin-top": "0", "margin-bottom": "0", "font-size": "1rem", "line-height": "1.7", color: "token(ink-muted)" }, md: { color: "token(surface-muted)" }, lg: { color: "token(surface-muted)" } } },
            ],
          },
        ],
      }),
    ],
  },
};
