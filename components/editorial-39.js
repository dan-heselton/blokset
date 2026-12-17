// Slider: an architectural split-screen editorial slider where a full-bleed wiping room shot
// pairs with a floating material vignette straddling the seam beside the editorial text rail.
import { inset0, pad, themeBase, themeVariant } from "./_lib/themes.js";
import { bodyType, capsType, eyebrow, serifType } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "fg" },
  count: { color: "muted" },
  "slide-num": { color: "muted" },
  "slide-title": { color: "fg" },
  "slide-spec": { color: "muted" },
  "slide-text": { color: "muted" },
  "fg-frame": { "background-color": "bg" },
  rail: { "border-top-color": "line" },
  prev: { color: "fg", "background-color": "bg", "border-top-color": "line", "border-right-color": "line", "border-bottom-color": "line", "border-left-color": "line" },
  next: { color: "fg", "background-color": "bg", "border-top-color": "line", "border-right-color": "line", "border-bottom-color": "line", "border-left-color": "line" },
};
const t = (key) => themeBase("light", THEME[key]);
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1800&q=80`, alt });
const swatch = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1200&q=80`, alt });

const pillBtn = (key) => ({
  base: {
    "font-family": "token(font-mono)", "font-size": "0.75rem", "letter-spacing": "0.1em", "text-transform": "uppercase",
    cursor: "pointer", "user-select": "none", "min-height": "2.75rem", display: "flex", "align-items": "center",
    ...pad({ top: "0.625rem", right: "1.125rem", bottom: "0.625rem", left: "1.125rem" }),
    "border-top-width": "1px", "border-right-width": "1px", "border-bottom-width": "1px", "border-left-width": "1px",
    "border-top-style": "solid", "border-right-style": "solid", "border-bottom-style": "solid", "border-left-style": "solid",
    "border-top-left-radius": "999px", "border-top-right-radius": "999px",
    "border-bottom-left-radius": "999px", "border-bottom-right-radius": "999px",
    ...t(key),
  },
});

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-39",
  prefix: "editorial39",
  name: "Slider / Dual-plate split",
  category: "editorial",
  description: "A split-screen architectural slider where a wiping room photograph sits beside an editorial column, bridged at the seam by a floating detail vignette.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Interior Editions" },
    editions: {
      type: "list",
      fields: { title: "text", spec: "text", text: "text", image: "image", detail: "image" },
      default: [
        {
          title: "Villa Vester",
          spec: "LIMESTONE  ·  DOUGLAS FIR  ·  BRASS",
          text: "A lakeside residence shaped around three staggered terraces, where floor-to-ceiling timber frames long winter reflections.",
          image: photo("1600210492493-0946911123ea", "Bright dining room with timber table and panoramic glass"),
          detail: swatch("1565538810643-b5bdb714032a", "Honed marble counter and oak joinery"),
        },
        {
          title: "Kamo Study",
          spec: "CYPRESS  ·  WASHI  ·  CHARRED CEDAR",
          text: "A compact library and tea room enclosed in translucent screens that shift from amber to slate across the afternoon.",
          image: photo("1600607687920-4e2a09cf159d", "Open living space with timber finishes and a stair"),
          detail: swatch("1503602642458-232111445657", "Wooden stool against a blue studio background"),
        },
        {
          title: "Atelier Nord",
          spec: "SMOKED OAK  ·  LINEN  ·  TRAVERTINE",
          text: "A working architectural studio designed like a private dining room, with acoustic oak slats and unlacquered bronze.",
          image: photo("1497366216548-37526070297c", "Minimal studio office with long oak worktable"),
          detail: swatch("1611486212557-88be5ff6f941", "Oak side table holding architectural books"),
        },
        {
          title: "Hearth Room",
          spec: "CLAY PLASTER  ·  ASH  ·  WOOL",
          text: "Low seating arranged around a monolithic plaster hearth, keeping every sightline clear to the coastal horizon.",
          image: photo("1600585152220-90363fe7e115", "White and timber kitchen opening to living room"),
          detail: swatch("1540574163026-643ea20ade25", "Leather and linen seating detail"),
        },
      ],
    },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark", "accent"], map: THEME }),
  },

  tree: {
    role: "section",
    attrs: { "data-blok-stage": "" },
    style: {
      base: { ...t("section"), position: "relative", overflow: "hidden", "min-height": "54rem" },
      lg: { "min-height": "46rem" },
    },
    children: [
      {
        tag: "div", key: "slides", repeat: "editions",
        style: { base: { ...inset0, "z-index": "1" } },
        children: [{
          tag: "div", key: "slide", attrs: { "data-blok-stage-slide": "" },
          style: {
            base: {
              ...inset0, display: "grid", "grid-template-columns": "1fr", "row-gap": "0rem", "column-gap": "0rem",
            },
            lg: { "grid-template-columns": "0.85fr 1.15fr" },
          },
          children: [
            {
              tag: "div", key: "copy-col",
              style: {
                base: {
                  display: "flex", "flex-direction": "column", "justify-content": "center", "row-gap": "1.25rem",
                  ...pad({ top: "5rem", right: "1.5rem", bottom: "2rem", left: "1.5rem" }),
                },
                lg: { ...pad({ top: "6rem", right: "5rem", bottom: "7rem", left: "4rem" }) },
              },
              children: [{
                tag: "div", key: "copy", attrs: { "data-blok-stage-copy": "" },
                style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1rem", "max-width": "28rem" } },
                children: [
                  { tag: "div", key: "slide-num", bind: "@index", style: { base: { ...serifType({ "font-style": "italic", "font-size": "1.5rem", "line-height": "1" }), ...t("slide-num") } } },
                  { tag: "h3", key: "slide-title", bind: "item.title", style: { base: { ...capsType({ "font-size": "2rem", "line-height": "1.06" }), ...t("slide-title") }, lg: { "font-size": "2.75rem" } } },
                  { tag: "div", key: "slide-spec", bind: "item.spec", style: { base: { "font-family": "token(font-mono)", "font-size": "0.6875rem", "letter-spacing": "0.08em", "text-transform": "uppercase", ...t("slide-spec") } } },
                  { tag: "p", key: "slide-text", bind: "item.text", style: { base: { ...bodyType({ "font-size": "0.9375rem", "line-height": "1.65" }), ...t("slide-text") } } },
                ],
              }],
            },
            {
              tag: "div", key: "media-col",
              style: { base: { position: "relative", "min-height": "22rem" }, lg: { "min-height": "46rem" } },
              children: [
                {
                  tag: "div", key: "bg-wrap", attrs: { "data-blok-stage-bg": "" },
                  style: { base: { ...inset0, overflow: "hidden" } },
                  children: [{ tag: "img", key: "bg-image", bind: "item.image", style: { base: { ...inset0, width: "100%", height: "100%", "object-fit": "cover" } } }],
                },
                {
                  tag: "div", key: "fg-frame", attrs: { "data-blok-stage-fg": "" },
                  style: {
                    base: {
                      position: "absolute", bottom: "6rem", left: "1.25rem", width: "10rem", "z-index": "4",
                      ...pad("0.5rem"), ...t("fg-frame"),
                    },
                    lg: { bottom: "3rem", left: "-3.5rem", width: "13.5rem", ...pad("0.625rem") },
                  },
                  children: [{ tag: "img", key: "fg-image", bind: "item.detail", style: { base: { display: "block", width: "100%", "aspect-ratio": "4 / 5", "object-fit": "cover" } } }],
                },
              ],
            },
          ],
        }],
      },
      {
        tag: "div", key: "chrome",
        style: { base: { ...inset0, "z-index": "5", "pointer-events": "none" } },
        children: [{
          tag: "div", key: "hud",
          style: {
            base: {
              display: "flex", "flex-direction": "column", "justify-content": "space-between", "min-height": "54rem", "max-width": "none",
              ...pad({ top: "1.75rem", right: "1.5rem", bottom: "1.5rem", left: "1.5rem" }),
            },
            lg: { "min-height": "46rem", "max-width": "42.5%", ...pad({ top: "2.25rem", right: "3rem", bottom: "2.25rem", left: "4rem" }) },
          },
          children: [
            {
              tag: "div", key: "hud-top",
              style: { base: { display: "flex", "justify-content": "space-between", "align-items": "center", "pointer-events": "auto" } },
              children: [
                eyebrow({ style: "slash", color: t("eyebrow") }),
                { tag: "div", key: "count", text: "01 / 04", attrs: { "data-blok-stage-count": "" }, style: { base: { "font-family": "token(font-mono)", "font-size": "0.8125rem", "letter-spacing": "0.08em", ...t("count") } } },
              ],
            },
            {
              tag: "div", key: "rail",
              style: {
                base: {
                  display: "flex", "justify-content": "space-between", "align-items": "center", "padding-top": "1.25rem",
                  "border-top-width": "1px", "border-top-style": "solid", "pointer-events": "auto", ...t("rail"),
                },
              },
              children: [
                { tag: "div", key: "prev", text: "Prev", attrs: { "data-blok-stage-prev": "" }, style: pillBtn("prev") },
                { tag: "div", key: "next", text: "Next", attrs: { "data-blok-stage-next": "" }, style: pillBtn("next") },
              ],
            },
          ],
        }],
      },
    ],
  },
};
