// Quote block with attribution and secondary text.
import { themeBase, themeVariant } from "./_lib/themes.js";
import { HEADER_THEME, header, headerProps, shell } from "./_lib/blocks.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  ...HEADER_THEME,
  quote: { color: "fg" },
  attribution: { color: "muted" },
};
const t = (key) => themeBase("light", THEME[key]);

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-08",
  prefix: "editorial8",
  name: "Quote / Large",
  category: "editorial",
  description: "A large quote block with attribution and supporting text, like an epigraph.",

  props: {
    ...headerProps({
      eyebrow: "",
      heading: "",
      description: "",
    }),
    showHeader: { type: "boolean", default: false },
    quote: { type: "text", default: "The details are not the details. They make the product." },
    showAttribution: { type: "boolean", default: true },
    attribution: { type: "text", default: "Charles Eames" },
    showContext: { type: "boolean", default: true },
    context: { type: "text", default: "This belief shapes every pixel we place. The space between elements, the weight of a typeface, the duration of a transition—these are not afterthoughts. They are the work." },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark", "accent"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.1, targets: ["quote", "attribution", "context"] },
  },

  tree: {
    role: "section",
    style: { base: t("section") },
    children: [
      shell({
        tag: "div", key: "component",
        style: { base: { display: "flex", "flex-direction": "column", "row-gap": "2rem" } },
        children: [
          header({ t, layout: "stack", if: "showHeader" }),
          {
            tag: "div", key: "quote-block",
            style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1.25rem", "padding-left": "1.5rem", "border-left-width": "3px", "border-left-style": "solid", "border-left-color": "token(accent)" } },
            children: [
              {
                tag: "p", key: "quote", bind: "quote",
                style: { base: { "margin-top": "0", "margin-bottom": "0", "font-family": "token(font-serif)", "font-size": "2rem", "line-height": "1.2", "font-weight": "500", "font-style": "italic", ...t("quote") },
                lg: { "font-size": "2.75rem" } },
              },
              {
                tag: "div", key: "attribution", bind: "attribution", if: "showAttribution",
                style: { base: { "font-family": "token(font-mono)", "font-size": "0.9375rem", "line-height": "1.4", ...t("attribution") } },
              },
            ],
          },
          {
            tag: "div", key: "context", if: "showContext",
            style: { base: { "max-width": "40rem", display: "flex", "flex-direction": "column", "row-gap": "1rem" } },
            children: [
              { tag: "p", key: "context-text", bind: "context", style: { base: { "margin-top": "0", "margin-bottom": "0", "font-size": "1.125rem", "line-height": "1.65", color: "token(ink-muted)" }, md: { color: "token(surface-muted)" }, lg: { color: "token(surface-muted)" } } },
            ],
          },
        ],
      }),
    ],
  },
};
