// Approach: a full-bleed photograph divided into three columns by faint rules. A slashed eyebrow and
// a capitals heading sit at the top; three sectors with short notes line the bottom.
import { inset0, themeBase, themeVariant } from "./_lib/themes.js";
import { bodyType, capsType, columnRule, eyebrow, heading, shade } from "./_lib/editorial.js";

// The section always sits on a photograph, so the palette only shifts the shade and the type.
const THEME = {
  section: { "background-color": "card" },
};
const t = (key) => themeBase("dark", THEME[key]);
const inverse = { color: "token(text-inverse)" };

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-21",
  prefix: "editorial21",
  name: "Approach / Full-bleed columns",
  category: "editorial",
  description: "A full-bleed photograph split into three columns by faint rules, with a slashed eyebrow and capitals heading at the top and three sectors along the bottom.",

  props: {
    image: { type: "image", default: { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=2000&q=80", alt: "A dim restaurant with dark timber and warm pendant lights" } },
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Our approach" },
    heading: { type: "text", default: "Interiors shaped by simplicity, natural materials, and light." },
    showRules: { type: "boolean", default: true },
    sectors: {
      type: "list",
      fields: { title: "text", text: "text" },
      default: [
        { title: "Residential", text: "Homes planned around a daily rhythm, with calm layouts and materials that age well." },
        { title: "Hospitality", text: "Hotels and restaurants where atmosphere is built from light, texture, and quiet detail." },
        { title: "Workspaces", text: "Offices and studios arranged for focus, with warmth instead of formality." },
      ],
    },
  },

  variants: {
    theme: themeVariant({ default: "dark", options: ["dark", "light"], map: THEME, label: "Base color" }),
    overlay: {
      label: "Overlay",
      default: "medium",
      options: {
        subtle: { label: "Subtle", styles: { shade: { base: { "background-image": "linear-gradient(to bottom, token(shade-mid), token(shade-clear) 40%, token(shade-mid))" } } } },
        medium: null,
        strong: { label: "Strong", styles: { shade: { base: { "background-image": "linear-gradient(to bottom, token(shade-strong), token(shade-mid) 50%, token(shade-strong))" } } } },
      },
    },
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.1, targets: ["eyebrow", "heading"] },
    reveal: { preset: "fade-up", targets: ["sector"] },
    scroll: { preset: "parallax", targets: ["media"], strength: 0.1 },
  },

  tree: {
    role: "section",
    style: { base: { ...t("section"), position: "relative", isolation: "isolate", overflow: "hidden" } },
    children: [
      {
        tag: "div", key: "media",
        style: { base: { position: "absolute", top: "-8%", right: "0", bottom: "-8%", left: "0", "z-index": "-1" } },
        children: [
          { tag: "img", key: "image", bind: "image", style: { base: { ...inset0, width: "100%", height: "100%", "object-fit": "cover" } } },
          shade("shade", "to bottom", "token(shade-mid), token(shade-clear) 45%, token(shade-strong)"),
        ],
      },
      {
        role: "gutter",
        children: [{
          role: "container", size: "large",
          children: [{
            role: "section-padding", size: "large",
            children: [{
              tag: "div", key: "component",
              style: {
                base: { position: "relative", display: "flex", "flex-direction": "column", "justify-content": "space-between", "row-gap": "10rem", "min-height": "36rem" },
                lg: { "min-height": "46rem" },
              },
              children: [
                {
                  tag: "div", key: "rules", if: "showRules", decorative: true,
                  style: { base: { position: "absolute", top: "-12rem", right: "0", bottom: "-12rem", left: "0", "pointer-events": "none" } },
                  children: ["0%", "33.333%", "66.666%", "100%"].map((left, i) => columnRule(`rule-${i + 1}`, left, "token(line-inverse)")),
                },
                {
                  tag: "div", key: "top",
                  style: {
                    base: { position: "relative", display: "grid", "grid-template-columns": "1fr", "row-gap": "1.5rem", "column-gap": "0rem" },
                    lg: { "grid-template-columns": "repeat(3, minmax(0, 1fr))" },
                  },
                  children: [
                    eyebrow({ style: "slash", color: inverse, extra: { "align-self": "start", "padding-top": "0.5rem" } }),
                    {
                      tag: "div", key: "heading-cell",
                      style: {
                        base: { "grid-column-start": "auto", "grid-column-end": "auto", "padding-left": "0rem" },
                        lg: { "grid-column-start": "2", "grid-column-end": "4", "padding-left": "2.5rem" },
                      },
                      children: [heading({ type: capsType, size: ["1.875rem", "2.5rem", "3rem"], color: inverse, extra: { "max-width": "44rem" } })],
                    },
                  ],
                },
                {
                  tag: "div", key: "sectors", repeat: "sectors",
                  style: {
                    base: { position: "relative", display: "grid", "grid-template-columns": "1fr", "row-gap": "2rem", "column-gap": "0rem" },
                    md: { "grid-template-columns": "repeat(3, minmax(0, 1fr))" },
                  },
                  children: [{
                    tag: "div", key: "sector",
                    style: {
                      base: { display: "flex", "flex-direction": "column", "row-gap": "1rem", "padding-left": "0rem", "padding-right": "0rem" },
                      md: { "padding-left": "1.5rem", "padding-right": "1.5rem" },
                      lg: { "padding-left": "2.5rem", "padding-right": "2.5rem" },
                    },
                    children: [
                      { tag: "h3", key: "sector-title", bind: "item.title", style: { base: { ...capsType({ "font-size": "1.375rem", "line-height": "1.1" }), ...inverse } } },
                      { tag: "p", key: "sector-text", bind: "item.text", style: { base: { ...bodyType({ "font-size": "0.9375rem", "line-height": "1.55", "max-width": "22rem" }), color: "token(surface-muted)" } } },
                    ],
                  }],
                },
              ],
            }],
          }],
        }],
      },
    ],
  },
};
