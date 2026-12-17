// Slider: a 3D perspective architectural folio where rotating plates carry a layered floating
// editorial placard anchored to the lower corner of each photograph.
import { inset0, pad, themeBase, themeVariant } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, capsType, eyebrow, heading, serifType, shade } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "fg" },
  heading: { color: "fg" },
  placard: { "background-color": "bg", color: "fg" },
  "placard-num": { color: "muted" },
  "placard-title": { color: "fg" },
  "placard-meta": { color: "muted" },
  prev: { color: "fg", "border-top-color": "line", "border-right-color": "line", "border-bottom-color": "line", "border-left-color": "line" },
  next: { color: "fg", "border-top-color": "line", "border-right-color": "line", "border-bottom-color": "line", "border-left-color": "line" },
};
const t = (key) => themeBase("dark", THEME[key]);
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1400&q=80`, alt });

const ctrl = (key) => ({
  base: {
    "font-family": "token(font-mono)", "font-size": "0.75rem", "letter-spacing": "0.1em", "text-transform": "uppercase",
    cursor: "pointer", "user-select": "none",
    ...pad({ top: "0.625rem", right: "1.25rem", bottom: "0.625rem", left: "1.25rem" }),
    "border-top-width": "1px", "border-right-width": "1px", "border-bottom-width": "1px", "border-left-width": "1px",
    "border-top-style": "solid", "border-right-style": "solid", "border-bottom-style": "solid", "border-left-style": "solid",
    "border-top-left-radius": "999px", "border-top-right-radius": "999px",
    "border-bottom-left-radius": "999px", "border-bottom-right-radius": "999px",
    ...t(key),
  },
});

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-41",
  prefix: "editorial41",
  name: "Slider / Perspective folio",
  category: "editorial",
  description: "A 3D perspective architectural folio slider where each rotating plate carries a layered floating editorial placard in its lower corner.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Monograph Plates" },
    heading: { type: "text", default: "Selected studies in perspective." },
    plates: {
      type: "list",
      fields: { title: "text", meta: "text", image: "image" },
      default: [
        { title: "House Among Oaks", meta: "NAGANO  ·  2024", image: photo("1600585154340-be6161a56a0c", "Modern timber house behind oak trees") },
        { title: "Timber Alcove", meta: "KYOTO  ·  2025", image: photo("1545569341-9eb8b30979d9", "Courtyard garden seen through timber doors") },
        { title: "Tivoli Pavilion", meta: "TIVOLI  ·  2023", image: photo("1600596542815-ffad4c1539a9", "White modernist residence beside still pool") },
        { title: "Bredgade Salon", meta: "COPENHAGEN  ·  2026", image: photo("1618221195710-dd6b41faaea6", "Oak-panelled salon with brass floor lamp") },
        { title: "Harbor Reading Room", meta: "OSLO  ·  2024", image: photo("1600210492493-0946911123ea", "Bright timber dining room overlooking water") },
      ],
    },
  },

  variants: {
    theme: themeVariant({ default: "dark", options: ["dark", "light", "accent"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading", "controls"] },
  },

  tree: {
    role: "section",
    style: { base: { ...t("section"), overflow: "hidden" } },
    children: [
      shell({
        tag: "div", key: "component", attrs: { "data-blok-curve": "" },
        style: { base: { display: "flex", "flex-direction": "column", "row-gap": "2.5rem" }, lg: { "row-gap": "3.5rem" } },
        children: [
          {
            tag: "div", key: "top",
            style: {
              base: { display: "flex", "flex-direction": "column", "align-items": "flex-start", "justify-content": "flex-start", "row-gap": "1.25rem" },
              lg: { "flex-direction": "row", "align-items": "flex-end", "justify-content": "space-between" },
            },
            children: [
              {
                tag: "div", key: "title-wrap",
                style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1rem", "max-width": "38rem" } },
                children: [
                  eyebrow({ style: "slash", color: t("eyebrow") }),
                  heading({ type: capsType, size: ["1.875rem", "2.5rem", "3rem"], color: t("heading") }),
                ],
              },
              {
                tag: "div", key: "controls",
                style: { base: { display: "flex", "align-items": "center", "column-gap": "0.625rem" } },
                children: [
                  { tag: "div", key: "prev", text: "Prev", attrs: { "data-blok-curve-prev": "" }, style: ctrl("prev") },
                  { tag: "div", key: "next", text: "Next", attrs: { "data-blok-curve-next": "" }, style: ctrl("next") },
                ],
              },
            ],
          },
          {
            tag: "div", key: "stage",
            style: {
              base: { position: "relative", width: "100%", height: "26rem", perspective: "1200px" },
              lg: { height: "34rem" },
            },
            children: [{
              tag: "div", key: "slides", repeat: "plates",
              style: { base: { position: "relative", width: "100%", height: "100%" } },
              children: [{
                tag: "div", key: "slide", attrs: { "data-blok-slide": "" },
                style: {
                  base: {
                    position: "absolute", top: "0", left: "0", right: "0", bottom: "0",
                    width: "82%", "max-width": "34rem", "margin-top": "0", "margin-right": "auto", "margin-bottom": "0", "margin-left": "auto",
                    overflow: "hidden",
                  },
                  lg: { width: "36rem" },
                },
                children: [
                  { tag: "img", key: "slide-image", bind: "item.image", style: { base: { ...inset0, width: "100%", height: "100%", "object-fit": "cover" } } },
                  shade("slide-shade", "to top", "token(shade-mid), token(shade-clear) 45%"),
                  {
                    tag: "div", key: "placard",
                    style: {
                      base: {
                        position: "absolute", bottom: "1.25rem", left: "1.25rem", display: "flex", "flex-direction": "column", "row-gap": "0.375rem",
                        ...pad({ top: "1rem", right: "1.25rem", bottom: "1rem", left: "1.25rem" }),
                        ...t("placard"),
                      },
                    },
                    children: [
                      { tag: "div", key: "placard-num", bind: "@index", style: { base: { "font-family": "token(font-mono)", "font-size": "0.6875rem", "letter-spacing": "0.08em", ...t("placard-num") } } },
                      { tag: "h3", key: "placard-title", bind: "item.title", style: { base: { ...serifType({ "font-style": "italic", "font-size": "1.375rem", "line-height": "1.15" }), ...t("placard-title") } } },
                      { tag: "div", key: "placard-meta", bind: "item.meta", style: { base: { ...bodyType({ "font-size": "0.6875rem", "letter-spacing": "0.08em" }), ...t("placard-meta") } } },
                    ],
                  },
                ],
              }],
            }],
          },
        ],
      }),
    ],
  },
};
