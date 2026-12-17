// Layers: two full-bleed architectural plates stacked directly over one another. Dragging the
// circular aperture or pressing arrow keys reveals the hidden layer beneath.
import { inset0, pad, themeBase, themeVariant } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, capsType, eyebrow, hairline, heading, marker } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "fg" },
  heading: { color: "fg" },
  hint: { color: "bg", "background-color": "fg" },
  "spec-grid": { "border-top-color": "line" },
  "left-label": { color: "muted" },
  "left-text": { color: "fg" },
  "right-label": { color: "muted" },
  "right-text": { color: "fg" },
};
const t = (key) => themeBase("light", THEME[key]);
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=2000&q=80`, alt });

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-42",
  prefix: "editorial42",
  name: "Layers / Aperture diptych",
  category: "editorial",
  description: "Two stacked architectural photographs framed by hairline markers; dragging the circular aperture reveals the hidden evening or detail layer beneath.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Daylight Study" },
    heading: { type: "text", default: "Two interiors, two qualities of light." },
    hint: { type: "text", default: "Drag aperture  or  use arrow keys" },
    outerImage: { type: "image", default: photo("1600585152220-90363fe7e115", "Morning kitchen and dining space in pale daylight") },
    innerImage: { type: "image", default: photo("1618221195710-dd6b41faaea6", "Evening timber-panelled lounge lit by a brass lamp") },
    showRules: { type: "boolean", default: true },
    leftLabel: { type: "text", default: "08:30  /  North Elevation" },
    leftText: { type: "text", default: "High morning light washes across lime plaster and white oak, flattening shadow into a single pale plane." },
    rightLabel: { type: "text", default: "19:45  /  Timber & Brass" },
    rightText: { type: "text", default: "As twilight drops, warm tungsten grazes the wood grain and reverses the hierarchy of the room." },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark", "accent"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading", "spec-grid"] },
  },

  tree: {
    role: "section",
    style: { base: t("section") },
    children: [
      shell({
        tag: "div", key: "component",
        style: { base: { display: "flex", "flex-direction": "column", "row-gap": "2.25rem" }, lg: { "row-gap": "3rem" } },
        children: [
          {
            tag: "div", key: "header",
            style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1rem", "max-width": "44rem" } },
            children: [
              eyebrow({ style: "slash", color: t("eyebrow") }),
              heading({ type: capsType, size: ["1.875rem", "2.5rem", "3rem"], color: t("heading") }),
            ],
          },
          {
            tag: "div", key: "stage", attrs: { "data-blok-lens": "" },
            style: {
              base: { position: "relative", overflow: "hidden", width: "100%", "aspect-ratio": "4 / 3", cursor: "crosshair" },
              lg: { "aspect-ratio": "16 / 9" },
            },
            children: [
              { tag: "img", key: "outer-image", bind: "outerImage", style: { base: { ...inset0, width: "100%", height: "100%", "object-fit": "cover" } } },
              {
                tag: "div", key: "inner-layer", attrs: { "data-blok-lens-reveal": "" },
                style: { base: { ...inset0, "z-index": "2" } },
                children: [{ tag: "img", key: "inner-image", bind: "innerImage", style: { base: { ...inset0, width: "100%", height: "100%", "object-fit": "cover" } } }],
              },
              {
                tag: "div", key: "crosshairs", if: "showRules", decorative: true,
                style: { base: { ...inset0, "z-index": "3", "pointer-events": "none" } },
                children: [
                  hairline("rule-h", { top: "50%", left: "0", right: "0" }, "token(line-inverse)"),
                  hairline("rule-v", { top: "0", bottom: "0", left: "50%" }, "token(line-inverse)"),
                  marker("node-center", { top: "50%", left: "50%", color: "token(text-inverse)", size: "0.4375rem" }),
                ],
              },
              {
                tag: "div", key: "hint", bind: "hint",
                style: {
                  base: {
                    position: "absolute", bottom: "1.25rem", left: "1.25rem", "z-index": "4", "pointer-events": "none",
                    "font-family": "token(font-mono)", "font-size": "0.6875rem", "letter-spacing": "0.08em", "text-transform": "uppercase",
                    ...pad({ top: "0.5rem", right: "0.875rem", bottom: "0.5rem", left: "0.875rem" }),
                    ...t("hint"),
                  },
                },
              },
            ],
          },
          {
            tag: "div", key: "spec-grid",
            style: {
              base: {
                display: "grid", "grid-template-columns": "1fr", "row-gap": "1.75rem", "column-gap": "0rem",
                "padding-top": "1.75rem", "border-top-width": "1px", "border-top-style": "solid", ...t("spec-grid"),
              },
              lg: { "grid-template-columns": "repeat(2, minmax(0, 1fr))", "column-gap": "4rem", "row-gap": "0rem" },
            },
            children: [
              {
                tag: "div", key: "col-left",
                style: { base: { display: "flex", "flex-direction": "column", "row-gap": "0.5rem" } },
                children: [
                  { tag: "div", key: "left-label", bind: "leftLabel", style: { base: { "font-family": "token(font-mono)", "font-size": "0.75rem", "letter-spacing": "0.08em", "text-transform": "uppercase", ...t("left-label") } } },
                  { tag: "p", key: "left-text", bind: "leftText", style: { base: { ...bodyType({ "font-size": "0.9375rem", "max-width": "30rem" }), ...t("left-text") } } },
                ],
              },
              {
                tag: "div", key: "col-right",
                style: { base: { display: "flex", "flex-direction": "column", "row-gap": "0.5rem" } },
                children: [
                  { tag: "div", key: "right-label", bind: "rightLabel", style: { base: { "font-family": "token(font-mono)", "font-size": "0.75rem", "letter-spacing": "0.08em", "text-transform": "uppercase", ...t("right-label") } } },
                  { tag: "p", key: "right-text", bind: "rightText", style: { base: { ...bodyType({ "font-size": "0.9375rem", "max-width": "30rem" }), ...t("right-text") } } },
                ],
              },
            ],
          },
        ],
      }),
    ],
  },
};
