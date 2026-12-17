// Story lede: an eyebrow in the left column, a long serif statement and two short paragraphs in the
// right, then a small landscape photograph left and a large one right.
import { themeBase, themeVariant } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, eyebrow, heading } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  "eyebrow-label": { color: "fg" },
  heading: { color: "fg" },
  "body-one": { color: "fg" },
  "body-two": { color: "fg" },
};
const t = (key) => themeBase("light", THEME[key]);
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1800&q=80`, alt });

const body = (key, bind) => ({
  tag: "p", key, bind,
  style: { base: { ...bodyType({ "font-size": "0.875rem", "line-height": "1.6", opacity: "0.82" }), ...t(key) } },
});

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-19",
  prefix: "editorial19",
  name: "Story / Lede and pair",
  category: "editorial",
  description: "An eyebrow on the left and a long serif statement with two short paragraphs on the right, over a small and a large photograph.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Our story" },
    heading: { type: "text", default: "Stillwater began with a wish for a different relationship with movement: one shaped less by pressure and more by curiosity, consistency, and how you actually feel." },
    showBody: { type: "boolean", default: true, description: "Show the two short paragraphs." },
    bodyOne: { type: "text", default: "We bring together careful teaching, unhurried classes, and a calm room, so the practice is one you can return to through every season of life." },
    bodyTwo: { type: "text", default: "Movement was never meant to feel like another task on the list. Come as you are, leave a little lighter, and come back next week." },
    showImages: { type: "boolean", default: true },
    imageSmall: { type: "image", default: photo("1552196563-55cd4e45efb3", "A woman sitting cross-legged on a mat in a bright studio") },
    imageLarge: { type: "image", default: photo("1506126613408-eca07ce68773", "A person meditating by the water at sunset") },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark", "accent"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading", "body"] },
    reveal: { preset: "fade-up", targets: ["image-small", "image-large"] },
  },

  tree: {
    role: "section",
    style: { base: t("section") },
    children: [
      shell({
        tag: "div", key: "component",
        style: { base: { display: "flex", "flex-direction": "column", "row-gap": "3rem" }, lg: { "row-gap": "5.5rem" } },
        children: [
          {
            tag: "div", key: "top",
            style: {
              base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "1.75rem", "column-gap": "0rem" },
              lg: { "grid-template-columns": "1fr 1.5fr", "column-gap": "1.5rem" },
            },
            children: [
              eyebrow({ style: "dot", color: t("eyebrow-label"), glyphColor: { color: "token(accent)" }, extra: { "align-self": "start", "padding-top": "0.5rem" } }),
              {
                tag: "div", key: "copy",
                style: { base: { display: "flex", "flex-direction": "column", "row-gap": "2rem" }, lg: { "row-gap": "3.5rem" } },
                children: [
                  heading({ size: ["1.75rem", "2.125rem", "2.5rem"], color: t("heading"), extra: { "line-height": "1.22", "letter-spacing": "-0.01em" } }),
                  {
                    tag: "div", key: "body", if: "showBody",
                    style: {
                      base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "1rem", "column-gap": "2.5rem" },
                      md: { "grid-template-columns": "repeat(2, minmax(0, 1fr))" },
                    },
                    children: [body("body-one", "bodyOne"), body("body-two", "bodyTwo")],
                  },
                ],
              },
            ],
          },
          {
            tag: "div", key: "images", if: "showImages",
            style: {
              base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "1rem", "column-gap": "1.5rem", "align-items": "start" },
              lg: { "grid-template-columns": "1fr 1.5fr" },
            },
            children: [
              { tag: "img", key: "image-small", bind: "imageSmall", style: { base: { display: "block", width: "100%", "aspect-ratio": "4 / 3", "object-fit": "cover" } } },
              { tag: "img", key: "image-large", bind: "imageLarge", style: { base: { display: "block", width: "100%", "aspect-ratio": "4 / 3", "object-fit": "cover" } } },
            ],
          },
        ],
      }),
    ],
  },
};
