// Approach: a spacious Swiss-style manifesto with a small top eyebrow, a large left-aligned
// statement whose words brighten on scroll, a quiet secondary note offset to the right, and a foot label.
import { themeBase, themeVariant } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, displayType } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "muted" },
  statement: { color: "fg" },
  note: { color: "muted" },
  foot: { color: "muted" },
};
const t = (key) => themeBase("light", THEME[key]);

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-29",
  prefix: "editorial29",
  name: "Approach / Asymmetric prose",
  category: "editorial",
  description: "An ultra-minimal editorial spread with a top-left eyebrow, a large prose manifesto whose words brighten on scroll, an offset right-hand note, and a quiet foot label.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Our Approach" },
    statement: {
      type: "text",
      default: "We believe the most enduring spaces are shaped through a careful balance of individuality, function, and craftsmanship. Every interior begins with understanding how people live, what they value, and how a space should feel—then translating those ideas into considered forms, materials, and details that remain meaningful long after they are created.",
    },
    showNote: { type: "boolean", default: true },
    note: {
      type: "text",
      default: "From tailored interiors to handcrafted furniture, every element is designed as part of one considered vision. Through thoughtful proportions, refined materials, and close attention to detail, we create spaces that feel distinctly personal while carrying a sense of lasting elegance.",
    },
    showFoot: { type: "boolean", default: true },
    footLabel: { type: "text", default: "Services" },
    footHref: { type: "link", default: "#" },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark", "accent"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "note", "foot"] },
  },

  tree: {
    role: "section",
    style: { base: t("section") },
    children: [
      shell({
        tag: "div", key: "component",
        style: {
          base: { display: "flex", "flex-direction": "column", "justify-content": "space-between", "row-gap": "4rem" },
          lg: { "row-gap": "8rem" },
        },
        children: [
          {
            tag: "div", key: "lead",
            style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1.75rem", "max-width": "44rem" } },
            children: [
              {
                tag: "div", key: "eyebrow", bind: "eyebrow", if: "showEyebrow",
                style: { base: { ...bodyType({ "font-size": "0.875rem", "line-height": "1.3" }), ...t("eyebrow") } },
              },
              {
                tag: "h2", key: "statement", bind: "statement", attrs: { "data-blok-split": "words" },
                style: {
                  base: { ...displayType({ "font-size": "1.625rem", "line-height": "1.24", "font-weight": "400", "letter-spacing": "-0.025em" }), ...t("statement") },
                  md: { "font-size": "2.125rem" },
                  lg: { "font-size": "2.375rem" },
                },
              },
            ],
          },
          {
            tag: "div", key: "lower",
            style: {
              base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "3rem", "column-gap": "0rem", "align-items": "end" },
              lg: { "grid-template-columns": "1.8fr 1fr", "column-gap": "4rem" },
            },
            children: [
              {
                tag: "div", key: "foot-wrap",
                style: { base: { "grid-row-start": "2", "grid-row-end": "3" }, lg: { "grid-row-start": "1", "grid-row-end": "2" } },
                children: [{
                  tag: "a", key: "foot", bind: "footLabel", href: "footHref", if: "showFoot",
                  style: { base: { ...bodyType({ "font-size": "0.875rem", "line-height": "1.3" }), "text-decoration": "none", ...t("foot") } },
                }],
              },
              {
                tag: "p", key: "note", bind: "note", if: "showNote",
                style: {
                  base: { ...bodyType({ "font-size": "0.875rem", "line-height": "1.6", "max-width": "26rem" }), "grid-row-start": "1", "grid-row-end": "2", ...t("note") },
                  lg: { "grid-row-start": "1", "grid-row-end": "2" },
                },
              },
            ],
          },
        ],
      }),
    ],
  },
};
