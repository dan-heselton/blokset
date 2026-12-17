// Selected work: a full-bleed interior photograph with a heading top-left and a counter top-right,
// and a row of project cards along the bottom that slides one card at a time.
import { inset0, pad, themeBase, themeVariant } from "./_lib/themes.js";
import { bodyType, displayType, eyebrow, heading, shade } from "./_lib/editorial.js";

const THEME = {
  card: { "background-color": "bg" },
  "card-title": { color: "fg" },
  "card-number": { color: "muted" },
  "card-text": { color: "muted" },
  "card-link": { "background-color": "fg", color: "bg" },
  "card-link-dot": { "background-color": "bg" },
};
const t = (key) => themeBase("light", THEME[key]);
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1400&q=80`, alt });
const inverse = { color: "token(text-inverse)" };
const control = { base: { ...displayType({ "font-size": "1.125rem", "line-height": "1" }), ...inverse, cursor: "pointer", "user-select": "none", opacity: "0.8" } };

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-23",
  prefix: "editorial23",
  name: "Selected work / Card slider",
  category: "editorial",
  description: "A full-bleed interior photograph with a heading and counter at the top, and project cards along the bottom that slide one at a time.",

  props: {
    image: { type: "image", priority: true, default: { src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=2000&q=80", alt: "A bright kitchen and dining room with a rattan chair and a woven pendant" } },
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Selected work" },
    heading: { type: "text", default: "Quiet interiors, made for the people who live in them." },
    projects: {
      type: "list",
      fields: { title: "text", text: "text", image: "image", href: "link", linkLabel: "text" },
      default: [
        { title: "A quiet house on the bay", text: "A family home shaped by warm materials, made-to-measure furniture, and careful proportions.", image: photo("1555041469-a586c61ea9bc", "A green velvet sofa in a quiet room"), href: "#", linkLabel: "See project" },
        { title: "House with a gallery stair", text: "A double-height living room, opened up around a timber stair and a long window seat.", image: photo("1600566753086-00f18fb6b3ea", "A double-height living room with a staircase"), href: "#", linkLabel: "See project" },
        { title: "House among the trees", text: "A new build with a timber facade, set back from the road behind the old oaks.", image: photo("1600585154340-be6161a56a0c", "A modern house with a timber facade behind a tree"), href: "#", linkLabel: "See project" },
        { title: "Glass house on the hill", text: "Glass walls on three sides, with a floating stair and storage built into the core.", image: photo("1600573472550-8090b5e0745e", "A glass-walled living space with a floating staircase"), href: "#", linkLabel: "See project" },
      ],
    },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark"], map: THEME, label: "Card theme" }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.1, targets: ["eyebrow", "heading", "viewport"] },
  },

  tree: {
    role: "section",
    style: { base: { position: "relative", isolation: "isolate", overflow: "hidden", "background-color": "token(ink)" } },
    children: [
      {
        tag: "div", key: "media",
        style: { base: { ...inset0, "z-index": "-1" } },
        children: [
          { tag: "img", key: "image", bind: "image", style: { base: { ...inset0, width: "100%", height: "100%", "object-fit": "cover" } } },
          shade("shade", "to bottom", "token(shade-mid), token(shade-clear) 50%, token(shade-mid)"),
        ],
      },
      {
        role: "section-padding", size: "large",
        children: [{
          tag: "div", key: "component", attrs: { "data-blok-slider": "" },
          style: {
            base: { display: "flex", "flex-direction": "column", "justify-content": "space-between", "row-gap": "8rem", "min-height": "40rem" },
            lg: { "min-height": "52rem", "row-gap": "10rem" },
          },
          children: [
            {
              role: "gutter",
              children: [{
                role: "container", size: "large",
                children: [{
                  tag: "div", key: "top",
                  style: {
                    base: { display: "flex", "flex-direction": "column", "justify-content": "flex-start", "row-gap": "1.5rem", "column-gap": "2rem", "align-items": "flex-start" },
                    md: { "flex-direction": "row", "justify-content": "space-between" },
                  },
                  children: [
                    {
                      tag: "div", key: "title",
                      style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1rem", "max-width": "30rem" } },
                      children: [
                        eyebrow({ style: "mono", color: { color: "token(surface-muted)" } }),
                        heading({ type: displayType, size: ["2rem", "2.5rem", "2.75rem"], color: inverse, extra: { "line-height": "1.12" } }),
                      ],
                    },
                    {
                      tag: "div", key: "controls",
                      style: { base: { display: "flex", "align-items": "center", "column-gap": "1.25rem" } },
                      children: [
                        { tag: "div", key: "count", text: "01 / 04", attrs: { "data-blok-slider-count": "" }, style: { base: { ...displayType({ "font-size": "2.5rem", "line-height": "1", "letter-spacing": "-0.02em" }), ...inverse }, lg: { "font-size": "3rem" } } },
                        { tag: "div", key: "prev", text: "←", attrs: { "data-blok-slider-prev": "" }, style: control },
                        { tag: "div", key: "next", text: "→", attrs: { "data-blok-slider-next": "" }, style: control },
                      ],
                    },
                  ],
                }],
              }],
            },
            {
              tag: "div", key: "viewport",
              style: {
                base: { overflow: "hidden", width: "100%", "padding-left": "1.25rem" },
                md: { "padding-left": "30%" },
                lg: { "padding-left": "38%" },
              },
              children: [{
                tag: "div", key: "track", repeat: "projects", attrs: { "data-blok-slider-track": "" },
                style: { base: { display: "flex", "column-gap": "1.25rem", "touch-action": "pan-y" } },
                children: [{
                  tag: "div", key: "card", attrs: { "data-blok-slider-card": "" },
                  style: {
                    base: { display: "flex", "flex-direction": "column", "justify-content": "space-between", "row-gap": "2rem", "flex-shrink": "0", width: "86%", "min-height": "24rem", ...pad("1.5rem"), ...t("card") },
                    md: { width: "28rem" },
                    lg: { width: "36rem", "min-height": "26rem", ...pad("1.75rem") },
                  },
                  children: [
                    {
                      tag: "div", key: "card-head",
                      style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1.25rem" } },
                      children: [
                        {
                          tag: "div", key: "card-top",
                          style: { base: { display: "flex", "justify-content": "space-between", "align-items": "flex-start", "column-gap": "1.5rem" } },
                          children: [
                            { tag: "h3", key: "card-title", bind: "item.title", style: { base: { ...displayType({ "font-size": "1.5rem", "line-height": "1.2", "letter-spacing": "-0.015em", "max-width": "18rem" }), ...t("card-title") }, lg: { "font-size": "1.75rem" } } },
                            { tag: "div", key: "card-number", bind: "@index", style: { base: { ...bodyType({ "font-size": "0.8125rem", "line-height": "1.3" }), ...t("card-number") } } },
                          ],
                        },
                        { tag: "p", key: "card-text", bind: "item.text", style: { base: { ...bodyType({ "font-size": "0.875rem", "line-height": "1.55", "max-width": "22rem" }), ...t("card-text") } } },
                      ],
                    },
                    {
                      tag: "div", key: "card-foot",
                      style: { base: { display: "flex", "justify-content": "space-between", "align-items": "flex-end", "column-gap": "1.5rem" } },
                      children: [
                        {
                          tag: "a", key: "card-link", href: "item.href",
                          style: {
                            base: {
                              display: "inline-flex", "align-items": "center", "column-gap": "0.625rem", "text-decoration": "none",
                              "padding-top": "0.625rem", "padding-bottom": "0.625rem", "padding-left": "0.875rem", "padding-right": "1rem",
                              "border-top-left-radius": "token(radius)", "border-top-right-radius": "token(radius)", "border-bottom-left-radius": "token(radius)", "border-bottom-right-radius": "token(radius)",
                              "font-size": "0.9375rem", "line-height": "1.2", ...t("card-link"),
                            },
                          },
                          children: [
                            { tag: "div", key: "card-link-dot", decorative: true, style: { base: { width: "0.4375rem", height: "0.4375rem", "border-top-left-radius": "999px", "border-top-right-radius": "999px", "border-bottom-left-radius": "999px", "border-bottom-right-radius": "999px", ...t("card-link-dot") } } },
                            { tag: "div", key: "card-link-label", bind: "item.linkLabel" },
                          ],
                        },
                        { tag: "img", key: "card-image", bind: "item.image", style: { base: { display: "block", width: "9rem", "aspect-ratio": "1 / 1", "object-fit": "cover", "flex-shrink": "0" }, lg: { width: "14rem" } } },
                      ],
                    },
                  ],
                }],
              }],
            },
          ],
        }],
      },
    ],
  },
};
