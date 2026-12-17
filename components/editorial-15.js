// Story: a company statement and button at the top of the left column, a ruled list of services
// anchored to its bottom, and one tall photograph on the right.
import { themeBase, themeVariant } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { displayType, eyebrow, heading } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "muted" },
  heading: { color: "fg" },
  service: { color: "fg", "border-bottom-color": "line" },
};
const t = (key) => themeBase("light", THEME[key]);

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-15",
  prefix: "editorial15",
  name: "Story / Statement and services",
  category: "editorial",
  description: "A company statement and button at the top of the left column, a ruled list of services at its foot, and one tall photograph on the right.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Our story" },
    heading: { type: "text", default: "Halden Interiors makes calm rooms and made-to-measure furniture by balancing function, craft, and restraint." },
    showButtons: { type: "boolean", default: true },
    buttons: { type: "buttons", max: 2, default: [{ title: "Read our story", href: "#", variant: "dark" }] },
    showServices: { type: "boolean", default: true },
    services: {
      type: "list",
      fields: { title: "text", href: "link" },
      default: [
        { title: "Made-to-measure furniture", href: "#" },
        { title: "Interior design", href: "#" },
        { title: "Joinery and finishing", href: "#" },
      ],
    },
    image: { type: "image", default: { src: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=1600&q=80", alt: "A white kitchen with an island and timber stools" } },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark"], map: THEME }),
    "image-side": {
      label: "Image side",
      default: "right",
      options: {
        right: null,
        left: { label: "Left", styles: { component: { base: { "flex-direction": "column" }, lg: { "flex-direction": "row-reverse" } } } },
      },
    },
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading", "actions"] },
    reveal: { preset: "fade-up", targets: ["service"] },
  },

  tree: {
    role: "section",
    style: { base: t("section") },
    children: [
      shell({
        tag: "div", key: "component",
        style: {
          base: { display: "flex", "flex-direction": "column", "row-gap": "3rem", "column-gap": "0rem", "align-items": "stretch" },
          lg: { "flex-direction": "row", "column-gap": "2rem", "row-gap": "0rem" },
        },
        children: [
          {
            tag: "div", key: "copy",
            style: { base: { display: "flex", "flex-direction": "column", "justify-content": "space-between", "row-gap": "4rem", "flex-grow": "1", "flex-shrink": "1", "flex-basis": "0%" } },
            children: [
              {
                tag: "div", key: "intro",
                style: { base: { display: "flex", "flex-direction": "column", "align-items": "flex-start", "row-gap": "1.5rem" } },
                children: [
                  eyebrow({ style: "dot", color: t("eyebrow"), glyphColor: { color: "token(accent)" } }),
                  heading({ type: displayType, size: ["1.75rem", "2.25rem", "2.5rem"], color: t("heading"), extra: { "line-height": "1.2", "letter-spacing": "-0.02em", "max-width": "38rem" } }),
                  { tag: "div", key: "actions", repeat: "buttons", if: "showButtons", style: { base: { display: "flex", "flex-wrap": "wrap", "column-gap": "0.75rem", "row-gap": "0.75rem", "margin-top": "0.5rem" } } },
                ],
              },
              {
                tag: "div", key: "services", repeat: "services", if: "showServices",
                style: { base: { display: "flex", "flex-direction": "column" } },
                children: [{
                  tag: "a", key: "service", bind: "item.title", href: "item.href",
                  style: {
                    base: {
                      ...displayType({ "font-size": "1.25rem", "line-height": "1.3", "letter-spacing": "-0.01em" }),
                      display: "block", "text-decoration": "none",
                      "padding-top": "1.25rem", "padding-bottom": "1.25rem", "padding-left": "0.75rem",
                      "border-bottom-width": "1px", "border-bottom-style": "solid", ...t("service"),
                    },
                    lg: { "font-size": "1.5rem", "padding-top": "1.5rem", "padding-bottom": "1.5rem" },
                  },
                }],
              },
            ],
          },
          {
            tag: "div", key: "media", attrs: { "data-blok-reveal": "clip" },
            style: {
              base: { position: "relative", overflow: "hidden", "aspect-ratio": "4 / 5", "flex-grow": "1", "flex-shrink": "1", "flex-basis": "0%" },
              lg: { "aspect-ratio": "3 / 4" },
            },
            children: [{ tag: "img", key: "image", bind: "image", style: { base: { display: "block", width: "100%", height: "100%", "object-fit": "cover" } } }],
          },
        ],
      }),
    ],
  },
};
