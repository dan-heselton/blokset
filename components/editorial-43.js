// Slider: an index-driven layered editorial filmstrip where every slide stacks an overlapping
// vertical detail plate over the bottom-right corner of a wide architectural room shot.
import { pad, themeBase, themeVariant } from "./_lib/themes.js";
import { bodyType, capsType, eyebrow, heading, serifType } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "fg" },
  heading: { color: "fg" },
  count: { color: "fg" },
  "header-rule": { "background-color": "line" },
  "detail-frame": { "background-color": "bg" },
  "slide-num": { color: "muted" },
  "slide-title": { color: "fg" },
  "slide-place": { color: "muted" },
  prev: { "background-color": "fg", color: "bg" },
  next: { "background-color": "fg", color: "bg" },
};
const t = (key) => themeBase("light", THEME[key]);
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1600&q=80`, alt });
const detail = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1000&q=80`, alt });

const ctrl = (key) => ({
  base: {
    display: "flex", "align-items": "center", "justify-content": "center",
    width: "2.5rem", height: "2.5rem", cursor: "pointer", "user-select": "none",
    "font-size": "1rem", "line-height": "1", ...t(key),
  },
});

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-43",
  prefix: "editorial43",
  name: "Slider / Layered filmstrip",
  category: "editorial",
  description: "An index-driven architectural filmstrip slider where each slide layers a framed portrait detail plate over a wide room photograph while passed slides dim behind.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Folio Sequence" },
    heading: { type: "text", default: "Room and detail, side by side." },
    slides: {
      type: "list",
      fields: { title: "text", place: "text", image: "image", detail: "image" },
      default: [
        { title: "Dining Conservatory", place: "OSLO  ·  2025", image: photo("1600210492493-0946911123ea", "Minimal dining room overlooking coastal hills"), detail: detail("1503602642458-232111445657", "Pale wooden stool detail") },
        { title: "Marble & Oak Island", place: "ZURICH  ·  2024", image: photo("1600489000022-c2086d79f9d4", "Dark timber cabinetry and marble island"), detail: detail("1565538810643-b5bdb714032a", "Brass tap and stone detail") },
        { title: "Courtyard Threshold", place: "KYOTO  ·  2024", image: photo("1600585154340-be6161a56a0c", "Modern timber residence behind oak trees"), detail: detail("1545569341-9eb8b30979d9", "Sliding timber doors detail") },
        { title: "Evening Lounge", place: "COPENHAGEN  ·  2026", image: photo("1618221195710-dd6b41faaea6", "Timber-panelled living room with brass lamp"), detail: detail("1611486212557-88be5ff6f941", "Oak side table detail") },
        { title: "Linen Gallery", place: "STOCKHOLM  ·  2023", image: photo("1615529182904-14819c35db37", "Bright living room with sheer linen curtains"), detail: detail("1519710164239-da123dc03ef4", "Chair by sunlit window") },
      ],
    },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark", "accent"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading", "controls"] },
  },

  tree: {
    role: "section",
    style: { base: { ...t("section"), overflow: "hidden" } },
    children: [{
      role: "section-padding", size: "large",
      children: [{
        tag: "div", key: "component", attrs: { "data-blok-slider": "", "data-blok-slider-index": "" },
        style: { base: { display: "flex", "flex-direction": "column", "row-gap": "2.5rem" }, lg: { "row-gap": "3.5rem" } },
        children: [
          {
            role: "gutter",
            children: [{
              role: "container", size: "large",
              children: [{
                tag: "div", key: "header",
                style: {
                  base: { position: "relative", display: "flex", "flex-direction": "column", "align-items": "flex-start", "justify-content": "flex-start", "row-gap": "1.5rem", "padding-bottom": "1.75rem" },
                  lg: { "flex-direction": "row", "justify-content": "space-between", "align-items": "flex-end" },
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
                    style: { base: { display: "flex", "align-items": "center", "column-gap": "1rem" } },
                    children: [
                      { tag: "div", key: "count", text: "01 / 05", attrs: { "data-blok-slider-count": "" }, style: { base: { ...serifType({ "font-style": "italic", "font-size": "1.75rem", "line-height": "1" }), "margin-right": "0.5rem", ...t("count") } } },
                      { tag: "div", key: "prev", text: "←", attrs: { "data-blok-slider-prev": "" }, style: ctrl("prev") },
                      { tag: "div", key: "next", text: "→", attrs: { "data-blok-slider-next": "" }, style: ctrl("next") },
                    ],
                  },
                  { tag: "div", key: "header-rule", decorative: true, style: { base: { position: "absolute", bottom: "0", left: "0", right: "0", height: "1px", ...t("header-rule") } } },
                ],
              }],
            }],
          },
          {
            tag: "div", key: "viewport",
            style: {
              base: { overflow: "hidden", width: "100%", "padding-left": "1.25rem", "padding-right": "1.25rem" },
              lg: { "padding-left": "3rem", "padding-right": "3rem" },
            },
            children: [{
              tag: "div", key: "track", repeat: "slides", attrs: { "data-blok-slider-track": "" },
              style: { base: { display: "flex", "align-items": "flex-start", "column-gap": "1.5rem", "touch-action": "pan-y" }, lg: { "column-gap": "2.5rem" } },
              children: [{
                tag: "div", key: "card", attrs: { "data-blok-slider-card": "" },
                style: {
                  base: { display: "flex", "flex-direction": "column", "row-gap": "1.25rem", "flex-shrink": "0", width: "86%" },
                  md: { width: "32rem" },
                  lg: { width: "44rem" },
                },
                children: [
                  {
                    tag: "div", key: "stack",
                    style: { base: { position: "relative", "padding-bottom": "2rem", "padding-right": "0rem" }, lg: { "padding-bottom": "2.75rem", "padding-right": "2rem" } },
                    children: [
                      { tag: "img", key: "main-image", bind: "item.image", style: { base: { display: "block", width: "100%", "aspect-ratio": "16 / 10", "object-fit": "cover" } } },
                      {
                        tag: "div", key: "detail-frame",
                        style: {
                          base: { position: "absolute", bottom: "0", right: "0", width: "34%", ...pad("0.375rem"), ...t("detail-frame") },
                          lg: { width: "28%", ...pad("0.5rem") },
                        },
                        children: [{ tag: "img", key: "detail-image", bind: "item.detail", style: { base: { display: "block", width: "100%", "aspect-ratio": "3 / 4", "object-fit": "cover" } } }],
                      },
                    ],
                  },
                  {
                    tag: "div", key: "meta",
                    style: { base: { display: "flex", "justify-content": "space-between", "align-items": "baseline", "column-gap": "1rem" } },
                    children: [
                      {
                        tag: "div", key: "title-row",
                        style: { base: { display: "flex", "align-items": "baseline", "column-gap": "0.75rem" } },
                        children: [
                          { tag: "div", key: "slide-num", bind: "@index", style: { base: { "font-family": "token(font-mono)", "font-size": "0.75rem", ...t("slide-num") } } },
                          { tag: "h3", key: "slide-title", bind: "item.title", style: { base: { ...serifType({ "font-size": "1.5rem", "line-height": "1.15" }), ...t("slide-title") } } },
                        ],
                      },
                      { tag: "div", key: "slide-place", bind: "item.place", style: { base: { ...bodyType({ "font-size": "0.75rem", "letter-spacing": "0.08em" }), ...t("slide-place") } } },
                    ],
                  },
                ],
              }],
            }],
          },
        ],
      }],
    }],
  },
};
