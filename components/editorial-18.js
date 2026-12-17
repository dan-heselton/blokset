// Manifesto: a four-column grid drawn as visible rules with square markers, a serif headline that
// ends in italic, one large photograph, a short note with an underlined link, and two offset photographs.
import { themeBase, themeVariant } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, columnRule, marker, serifType } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  heading: { color: "fg" },
  "heading-italic": { color: "fg" },
  note: { color: "muted" },
  link: { color: "fg", "border-bottom-color": "fg" },
  "rule-1": { "background-color": "line" },
  "rule-2": { "background-color": "line" },
  "rule-3": { "background-color": "line" },
  "rule-4": { "background-color": "line" },
  "rule-5": { "background-color": "line" },
  "rule-top": { "background-color": "line" },
  "node-1": { "background-color": "fg" },
  "node-2": { "background-color": "fg" },
  "node-3": { "background-color": "fg" },
};
const t = (key) => themeBase("light", THEME[key]);
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1600&q=80`, alt });

const place = (col, colEnd, row, rowEnd) => ({
  base: { "grid-column-start": "auto", "grid-column-end": "auto", "grid-row-start": "auto", "grid-row-end": "auto" },
  lg: { "grid-column-start": String(col), "grid-column-end": String(colEnd), "grid-row-start": String(row), "grid-row-end": String(rowEnd) },
});

const headSize = { base: { "font-size": "2.75rem" }, md: { "font-size": "4rem" }, lg: { "font-size": "5.25rem" } };
const headPart = (key, bind, italic) => ({
  tag: key === "heading" ? "h2" : "p", key, bind,
  style: {
    base: { ...serifType({ "line-height": "1", "letter-spacing": "-0.035em", "font-style": italic ? "italic" : "normal" }), display: "inline", "margin-left": italic ? "0.22em" : "0em", ...headSize.base, ...t(key) },
    md: headSize.md, lg: headSize.lg,
  },
});

// A grid cell that holds one photograph. The cell stretches; the photograph keeps its ratio.
const cell = (key, bind, ratio, [col, colEnd, row, rowEnd], { justify = "flex-start", padTop = "0rem", ifProp } = {}) => {
  const p = place(col, colEnd, row, rowEnd);
  return {
    tag: "div", key: `${key}-cell`, ...(ifProp ? { if: ifProp } : {}),
    style: {
      base: { display: "flex", "flex-direction": "column", "justify-content": "flex-start", "padding-top": "0rem", ...p.base },
      lg: { ...p.lg, "justify-content": justify, "padding-top": padTop },
    },
    children: [{
      tag: "img", key, bind, attrs: { "data-blok-reveal": "clip" },
      style: { base: { display: "block", width: "100%", "aspect-ratio": ratio, "object-fit": "cover" } },
    }],
  };
};

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-18",
  prefix: "editorial18",
  name: "Manifesto / Visible grid",
  category: "editorial",
  description: "A four-column grid drawn as visible rules with square markers, a serif headline ending in italic, one large photograph, a short note, and two offset photographs.",

  props: {
    heading: { type: "text", default: "We make very few things," },
    headingItalic: { type: "text", default: "and make them to be kept.", description: "The italic end of the headline." },
    note: { type: "text", default: "Every piece starts as a full-scale drawing and ends as a numbered edition, finished by hand in our workshop. Nothing is hidden, so each one softens and darkens with the years." },
    showLink: { type: "boolean", default: true },
    linkLabel: { type: "text", default: "How a piece is made  →" },
    linkHref: { type: "link", default: "#" },
    image: { type: "image", default: photo("1540574163026-643ea20ade25", "A tan leather sofa against a pale wall") },
    showDetail: { type: "boolean", default: true, description: "Show the small photograph under the note." },
    detail: { type: "image", default: photo("1611486212557-88be5ff6f941", "An oak side table holding a few books") },
    showTall: { type: "boolean", default: true, description: "Show the tall photograph in the last column." },
    tall: { type: "image", default: photo("1503602642458-232111445657", "A pale wooden stool against a blue wall") },
    showGrid: { type: "boolean", default: true, description: "Draw the column rules and markers." },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.1, targets: ["headline", "note-block"] },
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
            tag: "div", key: "grid-art", if: "showGrid", decorative: true,
            style: { base: { position: "absolute", top: "-10rem", right: "0", bottom: "-10rem", left: "0", "pointer-events": "none" } },
            children: [
              ...["0%", "25%", "50%", "75%", "100%"].map((left, i) => {
                const rule = columnRule(`rule-${i + 1}`, left, "token(line)");
                return { ...rule, style: { ...rule.style, base: { ...rule.style.base, ...t(`rule-${i + 1}`) } } };
              }),
              {
                tag: "div", key: "rule-top",
                style: { base: { position: "absolute", top: "10rem", left: "0", right: "0", height: "1px", display: "none", ...t("rule-top") }, lg: { display: "block" } },
              },
              ...["0%", "50%", "100%"].map((left, i) => {
                const node = marker(`node-${i + 1}`, { top: "10rem", left, size: "0.5rem" });
                return { ...node, style: { base: { ...node.style.base, display: "none", ...t(`node-${i + 1}`) }, lg: { display: "block" } } };
              }),
            ],
          },
          {
            tag: "div", key: "layout",
            style: {
              base: { position: "relative", display: "grid", "grid-template-columns": "1fr", "row-gap": "2rem", "column-gap": "0rem" },
              lg: { "grid-template-columns": "repeat(4, minmax(0, 1fr))", "row-gap": "0rem" },
            },
            children: [
              {
                tag: "div", key: "headline",
                style: {
                  base: { ...place(1, 3, 1, 2).base, "padding-top": "1rem", "padding-bottom": "1rem" },
                  lg: { ...place(1, 3, 1, 2).lg, "padding-top": "5rem", "padding-bottom": "5rem" },
                },
                children: [headPart("heading", "heading", false), headPart("heading-italic", "headingItalic", true)],
              },
              cell("image", "image", "1 / 0.95", [1, 3, 2, 4]),
              {
                tag: "div", key: "note-block",
                style: {
                  base: { display: "flex", "flex-direction": "column", "align-items": "flex-start", "row-gap": "1.75rem", ...place(3, 4, 2, 3).base, "padding-left": "0rem", "padding-right": "0rem" },
                  lg: { ...place(3, 4, 2, 3).lg, "padding-left": "1.5rem", "padding-right": "1.5rem" },
                },
                children: [
                  { tag: "p", key: "note", bind: "note", style: { base: { ...bodyType({ "font-size": "0.9375rem", "line-height": "1.75" }), ...t("note") } } },
                  {
                    tag: "a", key: "link", bind: "linkLabel", href: "linkHref", if: "showLink",
                    style: { base: { "font-family": "token(font-mono)", "font-size": "0.75rem", "letter-spacing": "0.12em", "text-transform": "uppercase", "text-decoration": "none", "padding-bottom": "0.375rem", "border-bottom-width": "1px", "border-bottom-style": "solid", "white-space": "pre", ...t("link") } },
                  },
                ],
              },
              cell("detail", "detail", "1 / 1", [3, 4, 3, 4], { justify: "flex-end", ifProp: "showDetail" }),
              cell("tall", "tall", "2 / 3", [4, 5, 2, 4], { padTop: "12rem", ifProp: "showTall" }),
            ],
          },
        ],
      }),
    ],
  },
};
