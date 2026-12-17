// Exhibition: a museum-style horizontal scroll strip of numbered architectural plates.
// Desktop pins and glides sideways on scroll; mobile stacks vertically.
import { themeBase, themeVariant } from "./_lib/themes.js";
import { bodyType, capsType, eyebrow, heading, serifType } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "fg" },
  heading: { color: "fg" },
  dates: { color: "muted" },
  "header-rule": { "background-color": "line" },
  "plate-num": { color: "muted" },
  "plate-title": { color: "fg" },
  "plate-place": { color: "muted" },
};
const t = (key) => themeBase("light", THEME[key]);
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1400&q=80`, alt });

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-36",
  prefix: "editorial36",
  name: "Exhibition / Horizontal plates",
  category: "editorial",
  description: "A museum-style horizontal scroll exhibition of numbered architectural plates with serif titles and mono captions; stacks cleanly on mobile.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Exhibition 04" },
    heading: { type: "text", default: "Rooms shaped by quiet light." },
    showDates: { type: "boolean", default: true },
    dates: { type: "text", default: "October 14 — January 28  /  Kunsthalle Gallery" },
    plates: {
      type: "list",
      fields: { title: "text", place: "text", image: "image" },
      default: [
        { title: "Timber Alcove", place: "Kyoto, 2024", image: photo("1618221195710-dd6b41faaea6", "Living room with timber panelling and brass lamp") },
        { title: "White Courtyard", place: "Mallorca, 2023", image: photo("1600596542815-ffad4c1539a9", "White modernist residence beside still water") },
        { title: "Honed Island", place: "Oslo, 2025", image: photo("1565538810643-b5bdb714032a", "Marble countertop and oak shelving") },
        { title: "Sheer Light", place: "Copenhagen, 2024", image: photo("1615529182904-14819c35db37", "Living space with sheer linen curtains") },
        { title: "Oak Study", place: "Zurich, 2026", image: photo("1611486212557-88be5ff6f941", "Oak side table and minimalist shelving") },
      ],
    },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark", "accent"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading", "dates"] },
  },

  tree: {
    role: "section",
    attrs: { "data-blok-hscroll": "" },
    style: { base: { ...t("section"), overflow: "hidden" } },
    children: [{
      role: "section-padding", size: "large",
      children: [{
        tag: "div", key: "component",
        style: { base: { display: "flex", "flex-direction": "column", "row-gap": "2.5rem" }, lg: { "row-gap": "3.5rem" } },
        children: [
          {
            role: "gutter",
            children: [{
              role: "container", size: "large",
              children: [{
                tag: "div", key: "header",
                style: {
                  base: { position: "relative", display: "flex", "flex-direction": "column", "align-items": "flex-start", "justify-content": "flex-start", "row-gap": "1.25rem", "padding-bottom": "1.75rem" },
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
                    tag: "div", key: "dates", bind: "dates", if: "showDates",
                    style: { base: { "font-family": "token(font-mono)", "font-size": "0.75rem", "line-height": "1.4", "letter-spacing": "0.06em", "text-transform": "uppercase", "white-space": "pre-wrap", ...t("dates") } },
                  },
                  { tag: "div", key: "header-rule", decorative: true, style: { base: { position: "absolute", bottom: "0", left: "0", right: "0", height: "1px", ...t("header-rule") } } },
                ],
              }],
            }],
          },
          {
            tag: "div", key: "viewport",
            style: {
              base: { "padding-left": "1.25rem", "padding-right": "1.25rem" },
              lg: { "padding-left": "3rem", "padding-right": "3rem" },
            },
            children: [{
              tag: "div", key: "track", repeat: "plates", attrs: { "data-blok-hscroll-track": "" },
              style: {
                base: { display: "flex", "flex-direction": "column", "row-gap": "2.5rem", "column-gap": "0rem", width: "100%" },
                lg: { "flex-direction": "row", "row-gap": "0rem", "column-gap": "2rem", width: "max-content" },
              },
              children: [{
                tag: "div", key: "plate",
                style: {
                  base: { display: "flex", "flex-direction": "column", "row-gap": "0.875rem", width: "100%", "flex-shrink": "0" },
                  lg: { width: "26rem", "flex-shrink": "0" },
                },
                children: [
                  { tag: "img", key: "plate-image", bind: "item.image", style: { base: { display: "block", width: "100%", "aspect-ratio": "4 / 5", "object-fit": "cover" } } },
                  {
                    tag: "div", key: "plate-foot",
                    style: { base: { display: "flex", "justify-content": "space-between", "align-items": "baseline", "column-gap": "1rem" } },
                    children: [
                      {
                        tag: "div", key: "plate-label",
                        style: { base: { display: "flex", "align-items": "baseline", "column-gap": "0.625rem" } },
                        children: [
                          { tag: "div", key: "plate-num", bind: "@index", style: { base: { "font-family": "token(font-mono)", "font-size": "0.75rem", ...t("plate-num") } } },
                          { tag: "h3", key: "plate-title", bind: "item.title", style: { base: { ...serifType({ "font-size": "1.25rem", "line-height": "1.2" }), ...t("plate-title") } } },
                        ],
                      },
                      { tag: "div", key: "plate-place", bind: "item.place", style: { base: { ...bodyType({ "font-size": "0.8125rem" }), ...t("plate-place") } } },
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
