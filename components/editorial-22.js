// Founder: a capitals quote with a name and title, framed by ruled rows and columns that run past it,
// and a square portrait in the last column.
import { themeBase, themeVariant } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, capsType, eyebrow, heading } from "./_lib/editorial.js";

const RULES = ["row-top", "row-bottom", "col-1", "col-2", "col-3", "col-4"];
const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "fg" },
  heading: { color: "fg" },
  name: { color: "fg" },
  role: { color: "muted" },
  ...Object.fromEntries(RULES.map((key) => [key, { "background-color": "line" }])),
};
const t = (key) => themeBase("light", THEME[key]);

const row = (key, top) => ({
  tag: "div", key, decorative: true,
  style: { base: { position: "absolute", top, left: "-50vw", right: "-50vw", height: "1px", ...t(key) } },
});
const col = (key, left) => ({
  tag: "div", key, decorative: true,
  style: { base: { position: "absolute", top: "-10rem", bottom: "-10rem", left, width: "1px", display: "none", ...t(key) }, lg: { display: "block" } },
});

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-22",
  prefix: "editorial22",
  name: "Founder / Ruled quote",
  category: "editorial",
  description: "A capitals quote with a name and title, framed by ruled rows and columns that run past it, beside a square portrait.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "A single vision" },
    heading: { type: "text", default: "Refined spaces come from material, proportion, and clarity, where every element has a purpose and nothing feels excessive." },
    name: { type: "text", default: "Jonah Reyes" },
    role: { type: "text", default: "Founder and principal designer" },
    showPortrait: { type: "boolean", default: true },
    portrait: { type: "image", default: { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80", alt: "Portrait of a smiling man in a white T-shirt" } },
    showRules: { type: "boolean", default: true, description: "Draw the ruled frame." },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.1, targets: ["eyebrow", "heading", "person"] },
  },

  tree: {
    role: "section",
    style: { base: { ...t("section"), position: "relative", overflow: "hidden" } },
    children: [
      shell({
        tag: "div", key: "component",
        style: { base: { position: "relative" } },
        children: [
          {
            tag: "div", key: "rules", if: "showRules", decorative: true,
            style: { base: { position: "absolute", top: "0", right: "0", bottom: "0", left: "0", "pointer-events": "none" } },
            children: [
              row("row-top", "0%"), row("row-bottom", "100%"),
              col("col-1", "0%"), col("col-2", "33.333%"), col("col-3", "66.666%"), col("col-4", "100%"),
            ],
          },
          {
            tag: "div", key: "layout",
            style: {
              base: { position: "relative", display: "grid", "grid-template-columns": "1fr", "row-gap": "0rem", "column-gap": "0rem", "align-items": "stretch" },
              lg: { "grid-template-columns": "2fr 1fr" },
            },
            children: [
              {
                tag: "div", key: "copy",
                style: {
                  base: { display: "flex", "flex-direction": "column", "justify-content": "space-between", "row-gap": "3rem", "padding-top": "2.5rem", "padding-bottom": "2.5rem", "padding-left": "0rem", "padding-right": "0rem" },
                  lg: { "padding-top": "3.5rem", "padding-bottom": "3.5rem", "padding-left": "2.75rem", "padding-right": "4rem" },
                },
                children: [
                  {
                    tag: "div", key: "quote",
                    style: { base: { display: "flex", "flex-direction": "column", "row-gap": "2.5rem" }, lg: { "row-gap": "4rem" } },
                    children: [
                      eyebrow({ style: "slash", color: t("eyebrow") }),
                      heading({ type: capsType, size: ["1.625rem", "2.25rem", "2.75rem"], color: t("heading"), extra: { "line-height": "1.18" } }),
                    ],
                  },
                  {
                    tag: "div", key: "person",
                    style: { base: { display: "flex", "flex-direction": "column", "row-gap": "0.625rem" } },
                    children: [
                      { tag: "div", key: "name", bind: "name", style: { base: { ...capsType({ "font-size": "1.25rem", "line-height": "1.2" }), ...t("name") } } },
                      { tag: "div", key: "role", bind: "role", style: { base: { ...bodyType({ "font-size": "0.8125rem", "line-height": "1.3", "text-transform": "uppercase", "letter-spacing": "0.04em" }), ...t("role") } } },
                    ],
                  },
                ],
              },
              {
                tag: "img", key: "portrait", bind: "portrait", if: "showPortrait",
                style: { base: { display: "block", width: "100%", "aspect-ratio": "1 / 1", "object-fit": "cover" } },
              },
            ],
          },
        ],
      }),
    ],
  },
};
