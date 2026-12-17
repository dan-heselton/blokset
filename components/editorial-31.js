// Studio: a quiet top-left eyebrow and two-line heading over an architectural gallery slider
// with crisp square arrow buttons anchored at bottom-right.
import { themeBase, themeVariant } from "./_lib/themes.js";
import { bodyType, displayType, heading } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "muted" },
  heading: { color: "fg" },
  caption: { color: "muted" },
  prev: { "background-color": "fg", color: "bg" },
  next: { "background-color": "fg", color: "bg" },
};
const t = (key) => themeBase("light", THEME[key]);
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1600&q=80`, alt });

const buttonStyle = {
  base: {
    display: "flex", "align-items": "center", "justify-content": "center",
    width: "2.25rem", height: "2.25rem", cursor: "pointer", "user-select": "none",
    "border-top-left-radius": "0.25rem", "border-top-right-radius": "0.25rem",
    "border-bottom-left-radius": "0.25rem", "border-bottom-right-radius": "0.25rem",
    "font-size": "0.9375rem", "line-height": "1",
  },
};

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-31",
  prefix: "editorial31",
  name: "Studio / Gallery slider",
  category: "editorial",
  description: "A minimalist editorial gallery with a two-line display heading, a horizontal strip of architectural plates, and compact square navigation arrows bottom-right.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Why Atelier" },
    heading: { type: "text", default: "A more personal way to create space" },
    showCaptions: { type: "boolean", default: false, description: "Show a caption under each architectural plate." },
    slides: {
      type: "list",
      fields: { caption: "text", image: "image" },
      default: [
        { caption: "01 — Sculpted dining room overlooking coastal hills", image: photo("1600210492493-0946911123ea", "Minimalist dining room with sculptural ochre table and panoramic glazing") },
        { caption: "02 — Modular timber shelving in ribbed oak alcove", image: photo("1611486212557-88be5ff6f941", "Suspended architectural shelving against fluted wood panelling") },
        { caption: "03 — Sunlit lounge seating on limestone terrace", image: photo("1540574163026-643ea20ade25", "Low contemporary sofa beside warm travertine tables") },
        { caption: "04 — Hand-finished oak dining surface and joinery", image: photo("1600585152220-90363fe7e115", "Bright timber and stone interior bathed in afternoon light") },
      ],
    },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading", "viewport"] },
  },

  tree: {
    role: "section",
    style: { base: { ...t("section"), overflow: "hidden" } },
    children: [{
      role: "section-padding", size: "large",
      children: [{
        tag: "div", key: "component", attrs: { "data-blok-slider": "" },
        style: { base: { display: "flex", "flex-direction": "column", "row-gap": "2.5rem" }, lg: { "row-gap": "3rem" } },
        children: [
          {
            role: "gutter",
            children: [{
              role: "container", size: "large",
              children: [{
                tag: "div", key: "header",
                style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1rem", "max-width": "24rem" } },
                children: [
                  {
                    tag: "div", key: "eyebrow", bind: "eyebrow", if: "showEyebrow",
                    style: { base: { ...bodyType({ "font-size": "0.8125rem", "line-height": "1.3" }), ...t("eyebrow") } },
                  },
                  heading({ type: displayType, size: ["1.75rem", "2.125rem", "2.375rem"], color: t("heading"), extra: { "font-weight": "400", "line-height": "1.14", "letter-spacing": "-0.025em" } }),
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
              style: { base: { display: "flex", "align-items": "flex-start", "column-gap": "1rem", "touch-action": "pan-y" }, lg: { "column-gap": "1.25rem" } },
              children: [{
                tag: "div", key: "card", attrs: { "data-blok-slider-card": "" },
                style: {
                  base: { display: "flex", "flex-direction": "column", "row-gap": "0.75rem", "flex-shrink": "0", width: "84%" },
                  md: { width: "26rem" },
                  lg: { width: "36rem" },
                },
                children: [
                  { tag: "img", key: "card-image", bind: "item.image", style: { base: { display: "block", width: "100%", "aspect-ratio": "5 / 4", "object-fit": "cover" } } },
                  { tag: "div", key: "caption", bind: "item.caption", if: "showCaptions", style: { base: { "font-family": "token(font-mono)", "font-size": "0.75rem", "line-height": "1.4", ...t("caption") } } },
                ],
              }],
            }],
          },
          {
            role: "gutter",
            children: [{
              role: "container", size: "large",
              children: [{
                tag: "div", key: "controls",
                style: { base: { display: "flex", "justify-content": "flex-end", "align-items": "center", "column-gap": "0.5rem" } },
                children: [
                  { tag: "div", key: "prev", text: "←", attrs: { "data-blok-slider-prev": "" }, style: { base: { ...buttonStyle.base, ...t("prev") } } },
                  { tag: "div", key: "next", text: "→", attrs: { "data-blok-slider-next": "" }, style: { base: { ...buttonStyle.base, ...t("next") } } },
                ],
              }],
            }],
          },
        ],
      }],
    }],
  },
};
