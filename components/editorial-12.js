// Process: a sticky left column with an eyebrow, a short intro, and a portrait photograph,
// beside a heading and a ruled list of stages numbered on the right.
import { radius, themeBase, themeVariant } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, displayType, eyebrow, heading, serifType } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  "eyebrow-label": { color: "fg" },
  intro: { color: "muted" },
  heading: { color: "fg" },
  stage: { "border-top-color": "line" },
  stages: { "border-bottom-color": "line" },
  "stage-title": { color: "fg" },
  "stage-number": { color: "muted" },
  "stage-text": { color: "muted" },
};
const t = (key) => themeBase("light", THEME[key]);
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1200&q=80`, alt });

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-12",
  prefix: "editorial12",
  name: "Process / Ruled stages",
  category: "editorial",
  description: "A sticky left column with an eyebrow, a short intro, and a photograph, beside a heading and a ruled list of numbered stages.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Our process" },
    showIntro: { type: "boolean", default: true },
    intro: { type: "text", default: "From the first site visit to the day the keys change hands, every project moves through the same four stages, in the same order." },
    showImage: { type: "boolean", default: true },
    image: { type: "image", default: photo("1466611653911-95081537e5b7", "Wind turbines in a field at sunset") },
    heading: { type: "text", default: "Four stages, built to repeat." },
    stages: {
      type: "list",
      fields: { title: "text", text: "text" },
      default: [
        { title: "Survey and feasibility", text: "Ground studies, resource checks, and a read of the local rules. Every decision has data behind it before a permit is filed." },
        { title: "Engineering and design", text: "Structural, electrical, and civil drawings, with redundancy at every layer. Reliability is designed in, not added later." },
        { title: "Build and commissioning", text: "Procurement, logistics, and construction on a fixed timeline. We hand over only when every measure is met." },
        { title: "Care after handover", text: "Remote monitoring, planned maintenance, and tuning over the life of the project, so the investment keeps paying back." },
      ],
    },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark", "accent"], map: THEME }),
    "heading-font": {
      label: "Heading font",
      default: "sans",
      options: {
        sans: null,
        serif: {
          label: "Serif",
          styles: {
            heading: { base: { "font-family": "token(font-serif)", "letter-spacing": "-0.015em" } },
            "stage-title": { base: { "font-family": "token(font-serif)", "letter-spacing": "-0.005em" } },
          },
        },
      },
    },
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "intro", "heading"] },
    reveal: { preset: "fade-up", targets: ["stage"] },
  },

  tree: {
    role: "section",
    style: { base: t("section") },
    children: [
      shell({
        tag: "div", key: "component",
        style: {
          base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "3rem", "column-gap": "0rem", "align-items": "start" },
          lg: { "grid-template-columns": "1fr 1.4fr", "column-gap": "6rem", "row-gap": "0rem" },
        },
        children: [
          {
            tag: "div", key: "aside",
            style: {
              base: { display: "flex", "flex-direction": "column", "row-gap": "2rem", position: "relative", top: "0rem" },
              lg: { position: "sticky", top: "6rem", "row-gap": "4rem" },
            },
            children: [
              eyebrow({ style: "glyph", color: t("eyebrow-label") }),
              { tag: "p", key: "intro", bind: "intro", if: "showIntro", style: { base: { ...bodyType({ "font-size": "1.0625rem", "max-width": "23rem" }), ...t("intro") } } },
              {
                tag: "img", key: "image", bind: "image", if: "showImage", attrs: { "data-blok-reveal": "clip" },
                style: {
                  base: { display: "block", width: "100%", "max-width": "22rem", "aspect-ratio": "4 / 5", "object-fit": "cover", ...radius("token(radius-card)") },
                },
              },
            ],
          },
          {
            tag: "div", key: "main",
            style: { base: { display: "flex", "flex-direction": "column", "row-gap": "2.5rem" }, lg: { "row-gap": "4rem" } },
            children: [
              heading({ type: displayType, size: ["2.25rem", "3rem", "3.5rem"], color: t("heading"), extra: { "max-width": "36rem" } }),
              {
                tag: "div", key: "stages", repeat: "stages",
                style: { base: { display: "flex", "flex-direction": "column", "border-bottom-width": "1px", "border-bottom-style": "solid", ...t("stages") } },
                children: [{
                  tag: "div", key: "stage",
                  style: {
                    base: {
                      display: "flex", "flex-direction": "column", "row-gap": "1.25rem",
                      "padding-top": "1.5rem", "padding-bottom": "1.75rem",
                      "border-top-width": "1px", "border-top-style": "solid", ...t("stage"),
                    },
                    lg: { "padding-top": "1.75rem", "padding-bottom": "2.25rem", "row-gap": "1.75rem" },
                  },
                  children: [
                    {
                      tag: "div", key: "stage-head",
                      style: { base: { display: "flex", "justify-content": "space-between", "align-items": "baseline", "column-gap": "2rem" } },
                      children: [
                        { tag: "h3", key: "stage-title", bind: "item.title", style: { base: { ...displayType({ "font-size": "1.25rem", "line-height": "1.25", "letter-spacing": "-0.01em" }), ...t("stage-title") }, lg: { "font-size": "1.5rem" } } },
                        { tag: "div", key: "stage-number", bind: "@index", style: { base: { ...serifType({ "font-size": "1.125rem", "line-height": "1" }), ...t("stage-number") } } },
                      ],
                    },
                    { tag: "p", key: "stage-text", bind: "item.text", style: { base: { ...bodyType({ "font-size": "0.9375rem", "max-width": "34rem" }), ...t("stage-text") } } },
                  ],
                }],
              },
            ],
          },
        ],
      }),
    ],
  },
};
