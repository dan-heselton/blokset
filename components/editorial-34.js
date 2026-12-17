// Materials: four ruled vertical architectural columns. Hovering or clicking a panel opens its
// full-bleed material photograph and origin caption while compressing the other three to vertical titles.
import { inset0, pad, themeBase, themeVariant } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, capsType, eyebrow, heading, shade } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "fg" },
  heading: { color: "fg" },
  note: { color: "muted" },
  panel: { "background-color": "panel", "border-top-color": "line", "border-right-color": "line", "border-bottom-color": "line", "border-left-color": "line" },
  "panel-label": { color: "fg", "background-color": "bg" },
  "panel-origin": { color: "fg", "background-color": "bg" },
};
const t = (key) => themeBase("light", THEME[key]);
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1400&q=80`, alt });

const border = {
  "border-top-width": "1px", "border-right-width": "1px", "border-bottom-width": "1px", "border-left-width": "1px",
  "border-top-style": "solid", "border-right-style": "solid", "border-bottom-style": "solid", "border-left-style": "solid",
};

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-34",
  prefix: "editorial34",
  name: "Materials / Expanding columns",
  category: "editorial",
  description: "Four ruled material panels in a horizontal row; hovering or focusing a panel expands its photograph and origin tag while compressing the others to vertical labels.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Material palette" },
    heading: { type: "text", default: "Four honest surfaces, left unfinished by choice." },
    showNote: { type: "boolean", default: true },
    note: { type: "text", default: "Every room relies on a small vocabulary of raw timber, stone, metal, and mineral plaster that softens with touch and daylight." },
    materials: {
      type: "list",
      fields: { title: "text", origin: "text", image: "image" },
      default: [
        { title: "Brushed Oak", origin: "Sourced in Burgundy — Soap-finished", image: photo("1611486212557-88be5ff6f941", "Natural oak joinery holding ceramic vessels and books") },
        { title: "Honed Travertine", origin: "Quarried in Tivoli — Unfilled pores", image: photo("1565538810643-b5bdb714032a", "Honed stone countertop in soft daylight") },
        { title: "Smoked Ash", origin: "Kiln-cured timber — Matte wax", image: photo("1503602642458-232111445657", "Carved wooden stool in quiet studio") },
        { title: "Lime Plaster", origin: "Hand-trowelled — Mineral pigment", image: photo("1519710164239-da123dc03ef4", "Sunlit plaster wall behind an oak chair") },
      ],
    },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark", "accent"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading", "note"] },
  },

  tree: {
    role: "section",
    style: { base: t("section") },
    children: [
      shell({
        tag: "div", key: "component",
        style: { base: { display: "flex", "flex-direction": "column", "row-gap": "2.5rem" }, lg: { "row-gap": "3.5rem" } },
        children: [
          {
            tag: "div", key: "header",
            style: {
              base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "1.25rem", "column-gap": "0rem", "align-items": "end" },
              lg: { "grid-template-columns": "1.4fr 0.8fr", "column-gap": "3rem" },
            },
            children: [
              {
                tag: "div", key: "title-wrap",
                style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1rem" } },
                children: [
                  eyebrow({ style: "slash", color: t("eyebrow") }),
                  heading({ type: capsType, size: ["1.875rem", "2.5rem", "3rem"], color: t("heading") }),
                ],
              },
              {
                tag: "p", key: "note", bind: "note", if: "showNote",
                style: { base: { ...bodyType({ "font-size": "0.9375rem", "line-height": "1.6", "max-width": "24rem" }), ...t("note") } },
              },
            ],
          },
          {
            tag: "div", key: "panels", repeat: "materials", attrs: { "data-blok-columns": "" },
            style: {
              base: { display: "flex", "flex-direction": "column", "align-items": "stretch", "row-gap": "0.75rem", "column-gap": "0rem", height: "auto" },
              lg: { "flex-direction": "row", "row-gap": "0rem", "column-gap": "0.75rem", height: "34rem" },
            },
            children: [{
              tag: "div", key: "panel", attrs: { "data-blok-columns-item": "" },
              style: {
                base: {
                  position: "relative", display: "flex", "flex-direction": "column", "justify-content": "space-between",
                  overflow: "hidden", "min-width": "0px", height: "auto", "flex-grow": "0", "flex-basis": "auto", cursor: "pointer",
                  ...pad("1rem"), ...border, ...t("panel"),
                },
                lg: { height: "100%", "flex-grow": "1", "flex-basis": "0px", ...pad("1.25rem") },
              },
              children: [
                {
                  tag: "h3", key: "panel-label", bind: "item.title", attrs: { "data-blok-columns-label": "" },
                  style: {
                    base: {
                      position: "relative", "z-index": "2", "align-self": "flex-start",
                      "margin-top": "0", "margin-bottom": "0", "white-space": "nowrap",
                      ...capsType({ "font-size": "1.125rem", "line-height": "1" }),
                      ...pad({ top: "0.5rem", right: "0.75rem", bottom: "0.5rem", left: "0.75rem" }),
                      ...t("panel-label"),
                    },
                  },
                },
                {
                  tag: "div", key: "panel-origin", bind: "item.origin",
                  style: {
                    base: {
                      position: "relative", "z-index": "2", "align-self": "flex-start",
                      "font-family": "token(font-mono)", "font-size": "0.6875rem", "letter-spacing": "0.06em", "text-transform": "uppercase",
                      ...pad({ top: "0.4rem", right: "0.65rem", bottom: "0.4rem", left: "0.65rem" }),
                      ...t("panel-origin"),
                    },
                  },
                },
                {
                  tag: "div", key: "panel-media", attrs: { "data-blok-columns-media": "" },
                  style: {
                    base: { position: "relative", top: "auto", right: "auto", bottom: "auto", left: "auto", "z-index": "1", overflow: "hidden", width: "100%", height: "0px", "margin-top": "0.75rem", "aspect-ratio": "16 / 10" },
                    lg: { ...inset0, height: "100%", "margin-top": "0rem", "aspect-ratio": "auto", "z-index": "1" },
                  },
                  children: [
                    { tag: "img", key: "panel-image", bind: "item.image", style: { base: { display: "block", width: "100%", height: "100%", "object-fit": "cover" } } },
                    shade("panel-shade", "to bottom", "token(shade-clear) 40%, token(shade-mid)"),
                  ],
                },
              ],
            }],
          },
        ],
      }),
    ],
  },
};
