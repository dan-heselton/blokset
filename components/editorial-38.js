// Layers: three architectural photographic planes at different scroll-depth speeds sandwiching
// an oversized serif headline so typography sits physically between background and foreground plates.
import { pad, themeBase, themeVariant } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, eyebrow, heading, marker, serifType } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "fg" },
  heading: { color: "fg" },
  note: { color: "muted" },
  link: { color: "fg", "border-bottom-color": "fg" },
  "accent-plane": { "background-color": "panel", color: "fg" },
  "tag-label": { color: "muted" },
};
const t = (key) => themeBase("light", THEME[key]);
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1600&q=80`, alt });

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-38",
  prefix: "editorial38",
  name: "Layers / Depth triptych",
  category: "editorial",
  description: "Three photographic planes moving at separate scroll-depth speeds around an oversized serif headline sandwiched between background and foreground plates.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Spatial Depth" },
    heading: { type: "text", default: "Rooms layered in timber, shadow, and stillness." },
    note: { type: "text", default: "Instead of treating a wall as a backdrop, every surface carries its own thickness, shadow reveal, and plane of focus." },
    showLink: { type: "boolean", default: false, description: "Enable after setting the project URL." },
    linkLabel: { type: "text", default: "Explore spatial studies  ↗" },
    linkHref: { type: "link", default: "#" },
    backImage: { type: "image", default: photo("1615529182904-14819c35db37", "Wide daylight living room with sheer linen curtains") },
    frontImage: { type: "image", default: photo("1545569341-9eb8b30979d9", "Courtyard garden framed by sliding timber screens") },
    accentImage: { type: "image", default: photo("1611486212557-88be5ff6f941", "Oak side table holding architectural monographs") },
    plateTag: { type: "text", default: "Plate 03 — Joinery & Grain" },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark", "accent"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "note", "link"] },
  },

  tree: {
    role: "section",
    style: { base: { ...t("section"), overflow: "hidden" } },
    children: [
      shell({
        tag: "div", key: "component",
        style: {
          base: { position: "relative", display: "flex", "flex-direction": "column", "justify-content": "flex-start", "row-gap": "2.5rem", "min-height": "0rem" },
          lg: { "min-height": "54rem", "justify-content": "space-between", "row-gap": "4rem" },
        },
        children: [
          {
            tag: "div", key: "canvas",
            style: {
              base: { position: "relative", display: "flex", "flex-direction": "column", "justify-content": "flex-start", "row-gap": "1.75rem", "min-height": "0rem" },
              lg: { "min-height": "42rem", "justify-content": "center" },
            },
            children: [
              {
                tag: "div", key: "back-plane", attrs: { "data-blok-depth": "-0.14" },
                style: {
                  base: { position: "relative", top: "auto", left: "auto", width: "100%", "z-index": "1" },
                  lg: { position: "absolute", top: "0rem", left: "0rem", width: "54%" },
                },
                children: [{
                  tag: "img", key: "back-image", bind: "backImage",
                  style: { base: { display: "block", width: "100%", "aspect-ratio": "16 / 10", "object-fit": "cover" } },
                }],
              },
              {
                tag: "div", key: "type-plane",
                style: {
                  base: { position: "relative", "z-index": "2", display: "flex", "flex-direction": "column", "row-gap": "1.25rem", "padding-top": "0rem", "padding-left": "0rem", "max-width": "52rem" },
                  lg: { "padding-left": "10%", "padding-top": "4rem" },
                },
                children: [
                  eyebrow({ style: "slash", color: t("eyebrow") }),
                  heading({
                    type: serifType,
                    size: ["2.5rem", "3.75rem", "5.25rem"],
                    color: t("heading"),
                    attrs: { "data-blok-split": "rise" },
                    extra: { "line-height": "0.96", "letter-spacing": "-0.03em" },
                  }),
                ],
              },
              {
                tag: "div", key: "front-plane", attrs: { "data-blok-depth": "0.18" },
                style: {
                  base: { position: "relative", top: "auto", right: "auto", width: "100%", "z-index": "3" },
                  lg: { position: "absolute", top: "6rem", right: "0rem", width: "26%" },
                },
                children: [{
                  tag: "img", key: "front-image", bind: "frontImage",
                  style: { base: { display: "block", width: "100%", "aspect-ratio": "3 / 4", "object-fit": "cover" } },
                }],
              },
              {
                tag: "div", key: "accent-plane", attrs: { "data-blok-depth": "0.28" },
                style: {
                  base: { position: "relative", bottom: "auto", right: "auto", width: "100%", "z-index": "4", display: "flex", "flex-direction": "column", "row-gap": "0.625rem", ...pad("0.625rem"), ...t("accent-plane") },
                  lg: { position: "absolute", bottom: "0rem", right: "20%", width: "16rem" },
                },
                children: [
                  {
                    tag: "div", key: "accent-media",
                    style: { base: { position: "relative", overflow: "hidden" } },
                    children: [
                      { tag: "img", key: "accent-image", bind: "accentImage", style: { base: { display: "block", width: "100%", "aspect-ratio": "1 / 1", "object-fit": "cover" } } },
                      marker("accent-mark", { top: "0.5rem", left: "0.5rem", color: "token(text-inverse)", size: "0.375rem" }),
                    ],
                  },
                  { tag: "div", key: "tag-label", bind: "plateTag", style: { base: { "font-family": "token(font-mono)", "font-size": "0.6875rem", "letter-spacing": "0.06em", "text-transform": "uppercase", ...t("tag-label") } } },
                ],
              },
            ],
          },
          {
            tag: "div", key: "foot",
            style: {
              base: { position: "relative", "z-index": "5", display: "flex", "flex-direction": "column", "align-items": "flex-start", "row-gap": "1.25rem", "max-width": "26rem" },
            },
            children: [
              { tag: "p", key: "note", bind: "note", style: { base: { ...bodyType({ "font-size": "0.9375rem", "line-height": "1.65" }), ...t("note") } } },
              {
                tag: "a", key: "link", bind: "linkLabel", href: "linkHref", if: "showLink",
                style: { base: { "font-size": "0.875rem", "line-height": "1.2", "text-decoration": "none", "padding-bottom": "0.35rem", "border-bottom-width": "1px", "border-bottom-style": "solid", "white-space": "pre", ...t("link") } },
              },
            ],
          },
        ],
      }),
    ],
  },
};
