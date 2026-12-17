// Craft: three columns drawn as full-height rules. A photograph fills the first column; a small
// capitals heading sits in the second; a long capitals statement spans the last two, over two short notes.
import { themeBase, themeVariant } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, capsType, columnRule, eyebrow, heading } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "fg" },
  heading: { color: "fg" },
  statement: { color: "fg" },
  "note-one": { color: "muted" },
  "note-two": { color: "muted" },
  "rule-1": { "background-color": "line" },
  "rule-2": { "background-color": "line" },
  "rule-3": { "background-color": "line" },
  "rule-4": { "background-color": "line" },
};
const t = (key) => themeBase("light", THEME[key]);

const at = (col, colEnd, row, rowEnd) => ({
  base: { "grid-column-start": "auto", "grid-column-end": "auto", "grid-row-start": "auto", "grid-row-end": "auto" },
  lg: { "grid-column-start": String(col), "grid-column-end": String(colEnd), "grid-row-start": String(row), "grid-row-end": String(rowEnd) },
});

const note = (key, bind, col) => {
  const p = at(col, col + 1, 3, 4);
  return {
    tag: "p", key, bind,
    style: {
      base: { ...bodyType({ "font-size": "0.9375rem", "line-height": "1.65", "max-width": "24rem" }), ...p.base, "padding-left": "0rem", ...t(key) },
      lg: { ...p.lg, "padding-left": "3.5rem" },
    },
  };
};

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-20",
  prefix: "editorial20",
  name: "Craft / Column rules",
  category: "editorial",
  description: "Three columns drawn as full-height rules: a photograph in the first, a small capitals heading in the second, and a long capitals statement across the last two over two short notes.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Craft" },
    heading: { type: "text", default: "Craft, at its core." },
    statement: { type: "text", default: "Every piece is resolved through detail. Edges are softened, joints are hidden, and surfaces are finished by hand, so the room feels calm and nothing asks for attention." },
    showNotes: { type: "boolean", default: true },
    noteOne: { type: "text", default: "We work with a small circle of carpenters and makers, so each detail is tested in the workshop before it reaches the room." },
    noteTwo: { type: "text", default: "The work starts with material. We study its grain, weight, and the way it takes light, then let proportion and restraint decide the rest." },
    image: { type: "image", default: { src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1400&q=80", alt: "A living room with a grey sofa, leather stools, and a brass lamp" } },
    showRules: { type: "boolean", default: true, description: "Draw the full-height column rules." },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.1, targets: ["eyebrow", "heading", "statement", "note-one", "note-two"] },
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
            style: { base: { position: "absolute", top: "-12rem", right: "0", bottom: "-12rem", left: "0", "pointer-events": "none" } },
            children: ["0%", "33.333%", "66.666%", "100%"].map((left, i) => {
              const rule = columnRule(`rule-${i + 1}`, left, "token(line)");
              return { ...rule, style: { ...rule.style, base: { ...rule.style.base, ...t(`rule-${i + 1}`) } } };
            }),
          },
          {
            tag: "div", key: "layout",
            style: {
              base: { position: "relative", display: "grid", "grid-template-columns": "1fr", "row-gap": "2rem", "column-gap": "0rem" },
              lg: { "grid-template-columns": "repeat(3, minmax(0, 1fr))", "row-gap": "2.5rem" },
            },
            children: [
              {
                tag: "div", key: "media",
                style: { base: { ...at(1, 2, 1, 4).base }, lg: { ...at(1, 2, 1, 4).lg } },
                children: [{
                  tag: "img", key: "image", bind: "image", attrs: { "data-blok-reveal": "clip" },
                  style: { base: { display: "block", width: "100%", "aspect-ratio": "4 / 5", "object-fit": "cover" } },
                }],
              },
              {
                tag: "div", key: "title",
                style: {
                  base: { display: "flex", "flex-direction": "column", "row-gap": "1.75rem", ...at(2, 4, 1, 2).base, "padding-left": "0rem" },
                  lg: { ...at(2, 4, 1, 2).lg, "padding-left": "3.5rem" },
                },
                children: [
                  eyebrow({ style: "slash", color: t("eyebrow") }),
                  heading({ type: capsType, size: ["2rem", "2.5rem", "3rem"], color: t("heading") }),
                ],
              },
              {
                tag: "p", key: "statement", bind: "statement",
                style: {
                  base: { ...capsType({ "line-height": "1.3", "letter-spacing": "0.015em" }), "font-size": "1.25rem", ...at(2, 4, 2, 3).base, "padding-top": "0rem", "padding-left": "0rem", "padding-right": "0rem", ...t("statement") },
                  md: { "font-size": "1.5rem" },
                  lg: { "font-size": "1.75rem", ...at(2, 4, 2, 3).lg, "padding-top": "10rem", "padding-left": "3.5rem", "padding-right": "3rem" },
                },
              },
              { ...note("note-one", "noteOne", 2), if: "showNotes" },
              { ...note("note-two", "noteTwo", 3), if: "showNotes" },
            ],
          },
        ],
      }),
    ],
  },
};
