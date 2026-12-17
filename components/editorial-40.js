// Layers: a cursor-reactive architectural moodboard with four floating photographic plates at
// separate pointer depths orbiting a centered editorial title and hairline scale card.
import { inset0, pad, themeBase, themeVariant } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, capsType, eyebrow, heading, marker } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "fg" },
  heading: { color: "fg" },
  note: { color: "muted" },
  "spec-card": { "background-color": "panel", color: "fg", "border-top-color": "line", "border-right-color": "line", "border-bottom-color": "line", "border-left-color": "line" },
  "spec-label": { color: "muted" },
  "spec-value": { color: "fg" },
};
const t = (key) => themeBase("light", THEME[key]);
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1400&q=80`, alt });

const border = {
  "border-top-width": "1px", "border-right-width": "1px", "border-bottom-width": "1px", "border-left-width": "1px",
  "border-top-style": "solid", "border-right-style": "solid", "border-bottom-style": "solid", "border-left-style": "solid",
};

const layer = (key, bind, ratio, depth, mobileShow, placeLg) => ({
  tag: "div", key, attrs: { "data-blok-pointer-layer": "", "data-blok-depth": depth },
  style: {
    base: { display: mobileShow ? "block" : "none", position: "relative", top: "auto", right: "auto", bottom: "auto", left: "auto", width: "100%" },
    lg: { display: "block", position: "absolute", ...placeLg },
  },
  children: [{
    tag: "img", key: `${key}-img`, bind,
    style: { base: { display: "block", width: "100%", "aspect-ratio": ratio, "object-fit": "cover" } },
  }],
});

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-40",
  prefix: "editorial40",
  name: "Layers / Pointer atelier",
  category: "editorial",
  description: "An interactive cursor-depth architectural moodboard where four photographic plates float at varying pointer parallax depths around a centered caps-serif title.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Studio Archive" },
    heading: { type: "text", default: "Atelier Study" },
    showNote: { type: "boolean", default: true },
    note: { type: "text", default: "Four concurrent studies in timber joinery, cast shadow, and mineral surface—arranged on the studio pinboard." },
    specLabel: { type: "text", default: "Edition 04  /  Scale" },
    specValue: { type: "text", default: "1 : 50 Monograph" },
    plateOne: { type: "image", default: photo("1618221195710-dd6b41faaea6", "Timber-panelled living room with brass lamp") },
    plateTwo: { type: "image", default: photo("1565538810643-b5bdb714032a", "Honed marble counter and oak shelves") },
    plateThree: { type: "image", default: photo("1503602642458-232111445657", "Carved ash stool against pale wall") },
    plateFour: { type: "image", default: photo("1519710164239-da123dc03ef4", "Sunlit room with wooden chair") },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark", "accent"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading", "note"] },
  },

  tree: {
    role: "section",
    attrs: { "data-blok-pointer": "" },
    style: { base: { ...t("section"), position: "relative", overflow: "hidden" } },
    children: [
      shell({
        tag: "div", key: "component",
        style: {
          base: { position: "relative", display: "flex", "flex-direction": "column", "justify-content": "flex-start", "align-items": "stretch", "row-gap": "2rem", "min-height": "0rem" },
          lg: { "min-height": "48rem", "justify-content": "center", "align-items": "center" },
        },
        children: [
          layer("plate-one", "plateOne", "4 / 5", "-14", true, { top: "0rem", left: "0rem", width: "22%", right: "auto", bottom: "auto" }),
          layer("plate-two", "plateTwo", "16 / 10", "14", true, { top: "2rem", right: "0rem", width: "26%", left: "auto", bottom: "auto" }),
          layer("plate-three", "plateThree", "1 / 1", "22", false, { bottom: "0rem", left: "8%", width: "17%", top: "auto", right: "auto" }),
          layer("plate-four", "plateFour", "3 / 4", "-20", false, { bottom: "1rem", right: "6%", width: "21%", top: "auto", left: "auto" }),
          {
            tag: "div", key: "spec-card", attrs: { "data-blok-pointer-layer": "", "data-blok-depth": "28" },
            style: {
              base: { display: "none", "flex-direction": "column", "row-gap": "0.25rem", position: "relative", top: "auto", left: "auto", "z-index": "4", ...pad("0.875rem"), ...border, ...t("spec-card") },
              lg: { display: "flex", "flex-direction": "column", "row-gap": "0.25rem", position: "absolute", top: "22%", left: "16%" },
            },
            children: [
              { tag: "div", key: "spec-label", bind: "specLabel", style: { base: { "font-family": "token(font-mono)", "font-size": "0.625rem", "letter-spacing": "0.08em", "text-transform": "uppercase", ...t("spec-label") } } },
              { tag: "div", key: "spec-value", bind: "specValue", style: { base: { "font-family": "token(font-serif)", "font-style": "italic", "font-size": "1rem", ...t("spec-value") } } },
            ],
          },
          {
            tag: "div", key: "center",
            style: {
              base: { position: "relative", "z-index": "3", display: "flex", "flex-direction": "column", "align-items": "center", "text-align": "center", "row-gap": "1.25rem", "max-width": "34rem" },
            },
            children: [
              eyebrow({ style: "slash", color: t("eyebrow") }),
              heading({ type: capsType, size: ["2.75rem", "4rem", "5.25rem"], color: t("heading"), extra: { "line-height": "0.95" } }),
              { tag: "p", key: "note", bind: "note", if: "showNote", style: { base: { ...bodyType({ "font-size": "0.9375rem", "line-height": "1.6", "max-width": "26rem" }), ...t("note") } } },
            ],
          },
          marker("pin-tl", { top: "1.5rem", left: "50%", color: "token(accent)", size: "0.375rem" }),
        ],
      }),
    ],
  },
};
