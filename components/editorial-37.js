// Colophon: an oversized serif word split down the middle that parts on scroll to reveal
// a full-bleed interior photograph, anchored by a ruled three-column colophon strip below.
import { themeBase, themeVariant } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, serifType } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  "half-left": { "background-color": "bg" },
  "half-right": { "background-color": "bg" },
  "word-left": { color: "fg" },
  "word-right": { color: "fg" },
  colophon: { "border-top-color": "line" },
  "studio-label": { color: "muted" },
  "studio-text": { color: "fg" },
  "hours-label": { color: "muted" },
  "hours-text": { color: "fg" },
  "col-link": { color: "fg", "border-bottom-color": "fg" },
};
const t = (key) => themeBase("light", THEME[key]);

const wordStyle = {
  "margin-top": "0", "margin-bottom": "0", width: "auto",
  ...serifType({ "font-weight": "500", "line-height": "0.88", "letter-spacing": "-0.04em" }),
};

function half(side, hidden) {
  const key = side === "left" ? "half-left" : "half-right";
  const wordKey = side === "left" ? "word-left" : "word-right";
  return {
    tag: "div", key, attrs: { "data-blok-open-half": "" },
    style: {
      base: {
        position: "relative", top: "auto", right: "auto", bottom: "auto", left: "auto",
        "z-index": "2", display: hidden ? "none" : "block", overflow: "visible", width: "100%", height: "auto",
        "padding-top": hidden ? "0rem" : "3rem", "padding-right": hidden ? "0rem" : "1.25rem",
        "padding-bottom": hidden ? "0rem" : "1.25rem", "padding-left": hidden ? "0rem" : "1.25rem",
        ...t(key),
      },
      lg: {
        position: "absolute", top: "0", right: side === "right" ? "0" : "auto", bottom: "0", left: side === "left" ? "0" : "auto",
        display: "block", overflow: "hidden", width: "50%",
        "padding-top": "0rem", "padding-right": "0rem", "padding-bottom": "0rem", "padding-left": "0rem",
      },
    },
    children: [{
      tag: side === "left" ? "h2" : "div",
      key: wordKey,
      bind: "heading",
      decorative: hidden,
      attrs: { "data-blok-open-word": "" },
      style: {
        base: {
          ...wordStyle, ...t(wordKey),
          position: "relative", top: "auto", right: "auto", left: "auto",
          "font-size": "3.25rem", "white-space": "normal", transform: "none",
        },
        lg: {
          position: "absolute", top: "50%", left: side === "left" ? "0" : "auto", right: side === "right" ? "0" : "auto",
          "font-size": "16vw", "white-space": "nowrap", transform: "translateY(-50%)",
        },
      },
    }],
  };
}

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-37",
  prefix: "editorial37",
  name: "Colophon / Split aperture",
  category: "editorial",
  description: "An oversized serif word split down the middle that parts on scroll to reveal a full-bleed photograph, followed by a ruled three-column studio colophon.",

  props: {
    heading: { type: "text", default: "Stillness" },
    image: {
      type: "image",
      default: { src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=2000&q=80", alt: "Minimal sunlit dining room with timber chairs and calm light" },
    },
    showColophon: { type: "boolean", default: true },
    studioLabel: { type: "text", default: "Studio" },
    studioText: { type: "text", default: "14 Bredgade, 2nd Floor  /  Copenhagen" },
    hoursLabel: { type: "text", default: "Visits" },
    hoursText: { type: "text", default: "Tuesday to Friday, by appointment" },
    showLink: { type: "boolean", default: false, description: "Enable after setting the enquiry URL." },
    linkLabel: { type: "text", default: "Inquire  ↗" },
    linkHref: { type: "link", default: "#" },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark", "accent"], map: THEME }),
  },

  tree: {
    role: "section",
    style: { base: { ...t("section"), overflow: "hidden" } },
    children: [
      {
        tag: "div", key: "aperture", attrs: { "data-blok-open": "" },
        style: {
          base: { position: "relative", overflow: "hidden", "min-height": "0px" },
          lg: { "min-height": "90svh" },
        },
        children: [{
          tag: "div", key: "stage", attrs: { "data-blok-open-stage": "" },
          style: {
            base: { position: "relative", display: "flex", "flex-direction": "column", overflow: "hidden", width: "100%", "min-height": "0px" },
            lg: { display: "block", "min-height": "90svh" },
          },
          children: [
            half("left", false),
            half("right", true),
            {
              tag: "div", key: "media",
              style: {
                base: { position: "relative", top: "auto", right: "auto", bottom: "auto", left: "auto", "z-index": "1", width: "100%", height: "auto", overflow: "hidden", "aspect-ratio": "4 / 5" },
                lg: { position: "absolute", top: "0", right: "0", bottom: "0", left: "0", height: "100%", "aspect-ratio": "auto" },
              },
              children: [{
                tag: "img", key: "photo", bind: "image",
                style: { base: { display: "block", width: "100%", height: "100%", "object-fit": "cover" } },
              }],
            },
          ],
        }],
      },
      shell({
        tag: "div", key: "colophon", if: "showColophon",
        style: {
          base: {
            display: "grid", "grid-template-columns": "1fr", "row-gap": "1.75rem", "column-gap": "0rem", "align-items": "stretch",
            "padding-top": "2rem", "border-top-width": "1px", "border-top-style": "solid", ...t("colophon"),
          },
          lg: { "grid-template-columns": "repeat(3, minmax(0, 1fr))", "column-gap": "2.5rem", "row-gap": "0rem", "align-items": "end" },
        },
        children: [
          {
            tag: "div", key: "col-studio",
            style: { base: { display: "flex", "flex-direction": "column", "row-gap": "0.375rem" } },
            children: [
              { tag: "div", key: "studio-label", bind: "studioLabel", style: { base: { "font-family": "token(font-mono)", "font-size": "0.6875rem", "letter-spacing": "0.08em", "text-transform": "uppercase", ...t("studio-label") } } },
              { tag: "div", key: "studio-text", bind: "studioText", style: { base: { ...bodyType({ "font-size": "0.9375rem" }), ...t("studio-text") } } },
            ],
          },
          {
            tag: "div", key: "col-hours",
            style: { base: { display: "flex", "flex-direction": "column", "row-gap": "0.375rem" } },
            children: [
              { tag: "div", key: "hours-label", bind: "hoursLabel", style: { base: { "font-family": "token(font-mono)", "font-size": "0.6875rem", "letter-spacing": "0.08em", "text-transform": "uppercase", ...t("hours-label") } } },
              { tag: "div", key: "hours-text", bind: "hoursText", style: { base: { ...bodyType({ "font-size": "0.9375rem" }), ...t("hours-text") } } },
            ],
          },
          {
            tag: "div", key: "col-action",
            style: { base: { display: "flex", "justify-content": "flex-start" }, lg: { "justify-content": "flex-end" } },
            children: [{
              tag: "a", key: "col-link", bind: "linkLabel", href: "linkHref", if: "showLink",
              style: { base: { ...serifType({ "font-style": "italic", "font-size": "1.125rem", "line-height": "1.2" }), "text-decoration": "none", "padding-bottom": "0.25rem", "border-bottom-width": "1px", "border-bottom-style": "solid", "white-space": "pre", ...t("col-link") } },
            }],
          },
        ],
      }, { size: "medium" }),
    ],
  },
};
