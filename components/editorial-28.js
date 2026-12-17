// Team: an uppercase split headline bridged by a horizontal rule, over an asymmetric four-column
// spread of five portraits and an editorial studio note.
import { themeBase, themeVariant } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, displayType } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "muted" },
  "heading-start": { color: "fg" },
  "heading-end": { color: "fg" },
  "heading-bar": { "background-color": "fg" },
  "header-rule": { "background-color": "line" },
  note: { color: "muted" },
  ...[1, 2, 3, 4, 5].reduce((acc, n) => ({
    ...acc,
    [`member-${n}-name`]: { color: "fg" },
    [`member-${n}-role`]: { color: "muted" },
  }), {}),
};
const t = (key) => themeBase("light", THEME[key]);
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1000&q=80`, alt });

const place = (col, colEnd, row, rowEnd) => ({
  base: { "grid-column-start": "auto", "grid-column-end": "auto", "grid-row-start": "auto", "grid-row-end": "auto" },
  lg: { "grid-column-start": String(col), "grid-column-end": String(colEnd), "grid-row-start": String(row), "grid-row-end": String(rowEnd) },
});

const member = (n, coords) => {
  const p = place(...coords);
  return {
    tag: "div", key: `member-${n}`,
    style: {
      base: { display: "flex", "flex-direction": "column", "row-gap": "0.625rem", ...p.base },
      lg: p.lg,
    },
    children: [
      {
        tag: "img", key: `member-${n}-image`, bind: `member${n}Image`, attrs: { "data-blok-reveal": "clip" },
        style: { base: { display: "block", width: "100%", "aspect-ratio": "4 / 5", "object-fit": "cover" } },
      },
      {
        tag: "div", key: `member-${n}-meta`,
        style: { base: { display: "flex", "justify-content": "space-between", "align-items": "baseline", "column-gap": "1rem" } },
        children: [
          { tag: "div", key: `member-${n}-name`, bind: `member${n}Name`, style: { base: { ...bodyType({ "font-size": "0.8125rem", "line-height": "1.3", "font-weight": "500" }), ...t(`member-${n}-name`) } } },
          { tag: "div", key: `member-${n}-role`, bind: `member${n}Role`, style: { base: { ...bodyType({ "font-size": "0.75rem", "line-height": "1.3" }), ...t(`member-${n}-role`) } } },
        ],
      },
    ],
  };
};

const titleStyle = {
  base: { ...displayType({ "font-size": "2rem", "line-height": "0.98", "font-weight": "500", "letter-spacing": "-0.03em", "text-transform": "uppercase" }) },
  md: { "font-size": "3rem" },
  lg: { "font-size": "4rem" },
};

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-28",
  prefix: "editorial28",
  name: "Team / Asymmetric spread",
  category: "editorial",
  description: "An uppercase split headline bridged by a thick rule over an asymmetric four-column spread of five studio portraits and a short editorial note.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Designers" },
    headingStart: { type: "text", default: "Designers behind" },
    headingEnd: { type: "text", default: "The vision" },
    showNote: { type: "boolean", default: true },
    note: { type: "text", default: "Our designers draw inspiration from contemporary architecture, natural materials, and the rhythms of everyday life. Each collection is thoughtfully developed to balance aesthetics, comfort, and practicality, creating furniture that feels timeless in every setting." },
    member1Image: { type: "image", default: photo("1500648767791-00dcc994a43e", "Designer seated in a sunlit room beside steel shelving") },
    member1Name: { type: "text", default: "Hee Welling" },
    member1Role: { type: "text", default: "Product Designer" },
    member2Image: { type: "image", default: photo("1507003211169-0a1dd7228f2d", "Lead designer seated on a linen sofa by tall windows") },
    member2Name: { type: "text", default: "Jordan Ackmar" },
    member2Role: { type: "text", default: "Lead Designer" },
    member3Image: { type: "image", default: photo("1438761681033-6461ffad8d80", "Designer seated in a pale timber-panelled studio") },
    member3Name: { type: "text", default: "Tomoya Tabuchi" },
    member3Role: { type: "text", default: "Designer" },
    member4Image: { type: "image", default: photo("1494790108377-be9c29b29330", "Experience designer in a warm timber interior") },
    member4Name: { type: "text", default: "Raffaella Mangiarotti" },
    member4Role: { type: "text", default: "Experience Designer" },
    member5Image: { type: "image", default: photo("1544005313-94ddf0286df2", "Designer seated in a low green armchair against oak panelling") },
    member5Name: { type: "text", default: "Karri Monni" },
    member5Role: { type: "text", default: "Designer" },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark", "accent"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "title-row", "note"] },
  },

  tree: {
    role: "section",
    style: { base: t("section") },
    children: [
      shell({
        tag: "div", key: "component",
        style: { base: { display: "flex", "flex-direction": "column", "row-gap": "2rem" }, lg: { "row-gap": "2.75rem" } },
        children: [
          {
            tag: "div", key: "header",
            style: { base: { display: "flex", "flex-direction": "column", "row-gap": "0.75rem" } },
            children: [
              {
                tag: "div", key: "eyebrow", bind: "eyebrow", if: "showEyebrow",
                style: { base: { "font-family": "token(font-mono)", "font-size": "0.6875rem", "line-height": "1.3", "letter-spacing": "0.08em", "text-transform": "uppercase", ...t("eyebrow") } },
              },
              {
                tag: "div", key: "title-row",
                style: {
                  base: { display: "flex", "flex-direction": "column", "align-items": "flex-start", "justify-content": "flex-start", "row-gap": "0.75rem", "column-gap": "0rem", "padding-bottom": "1.5rem" },
                  lg: { "flex-direction": "row", "align-items": "center", "justify-content": "space-between", "column-gap": "2rem", "row-gap": "0rem", "padding-bottom": "1.75rem" },
                },
                children: [
                  { tag: "h2", key: "heading-start", bind: "headingStart", style: { ...titleStyle, base: { ...titleStyle.base, ...t("heading-start") } } },
                  {
                    tag: "div", key: "heading-bar", decorative: true,
                    style: {
                      base: { display: "none", height: "3px", "flex-grow": "1", "min-width": "3rem", ...t("heading-bar") },
                      lg: { display: "block" },
                    },
                  },
                  { tag: "div", key: "heading-end", bind: "headingEnd", style: { ...titleStyle, base: { ...titleStyle.base, ...t("heading-end") } } },
                ],
              },
              { tag: "div", key: "header-rule", decorative: true, style: { base: { width: "100%", height: "1px", ...t("header-rule") } } },
            ],
          },
          {
            tag: "div", key: "spread",
            style: {
              base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "2.25rem", "column-gap": "0rem", "align-items": "end" },
              md: { "grid-template-columns": "repeat(2, minmax(0, 1fr))", "column-gap": "1.5rem" },
              lg: { "grid-template-columns": "repeat(4, minmax(0, 1fr))", "column-gap": "1.5rem", "row-gap": "3rem" },
            },
            children: [
              member(1, [1, 2, 1, 2]),
              member(2, [2, 3, 1, 2]),
              {
                tag: "div", key: "note-cell", if: "showNote",
                style: {
                  base: { ...place(4, 5, 1, 2).base, "padding-bottom": "0.5rem" },
                  lg: { ...place(4, 5, 1, 2).lg, "padding-bottom": "2.25rem" },
                },
                children: [
                  { tag: "p", key: "note", bind: "note", style: { base: { ...bodyType({ "font-size": "0.8125rem", "line-height": "1.55" }), ...t("note") } } },
                ],
              },
              member(3, [1, 2, 2, 3]),
              member(4, [3, 4, 2, 3]),
              member(5, [4, 5, 2, 3]),
            ],
          },
        ],
      }),
    ],
  },
};
