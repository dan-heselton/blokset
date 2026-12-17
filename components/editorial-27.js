// Story: a full-bleed interior photograph with an oversized condensed uppercase headline above a
// full-width hairline with a square marker, and an editorial story column below on the right.
import { inset0, themeBase, themeVariant } from "./_lib/themes.js";
import { bodyType, displayType, hairline, heading, marker, shade } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "card" },
};
const t = (key) => themeBase("dark", THEME[key]);
const inverse = { color: "token(text-inverse)" };

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-27",
  prefix: "editorial27",
  name: "Story / Condensed hero",
  category: "editorial",
  description: "A full-bleed interior photograph with a towering uppercase headline above a full-width hairline rule with a square marker, and a short story column below on the right.",

  props: {
    image: {
      type: "image", priority: true,
      default: { src: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=2000&q=80", alt: "A warm living room with sheer curtains and soft daylight" },
    },
    showMonogram: { type: "boolean", default: true },
    monogram: { type: "text", default: "RA" },
    heading: { type: "text", default: "Timeless design begins with purpose." },
    showRule: { type: "boolean", default: true, description: "Draw the horizontal rule and edge marker." },
    storyTitle: { type: "text", default: "Our Story — Designing Spaces That Endure" },
    storyBody: { type: "text", default: "Monochrome was founded on the belief that furniture should do more than occupy a space—it should enrich the way people live. By combining contemporary design with honest materials and refined craftsmanship, we create timeless pieces that bring warmth, functionality, and enduring character into modern homes." },
  },

  variants: {
    theme: themeVariant({ default: "dark", options: ["dark", "light"], map: THEME, label: "Base color" }),
    overlay: {
      label: "Overlay",
      default: "medium",
      options: {
        subtle: { label: "Subtle", styles: { shade: { base: { "background-image": "linear-gradient(to bottom, token(shade-mid), token(shade-clear) 45%, token(shade-mid))" } } } },
        medium: null,
        strong: { label: "Strong", styles: { shade: { base: { "background-image": "linear-gradient(to bottom, token(shade-strong), token(shade-mid) 50%, token(shade-strong))" } } } },
      },
    },
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.1, targets: ["monogram", "story"] },
    scroll: { preset: "parallax", targets: ["media"], strength: 0.1 },
  },

  tree: {
    role: "section",
    style: { base: { ...t("section"), position: "relative", isolation: "isolate", overflow: "hidden", "background-color": "token(ink)" } },
    children: [
      {
        tag: "div", key: "media",
        style: { base: { position: "absolute", top: "-8%", right: "0", bottom: "-8%", left: "0", "z-index": "-1" } },
        children: [
          { tag: "img", key: "image", bind: "image", style: { base: { ...inset0, width: "100%", height: "100%", "object-fit": "cover" } } },
          shade("shade", "to bottom", "token(shade-mid), token(shade-clear) 45%, token(shade-strong)"),
        ],
      },
      {
        role: "gutter",
        children: [{
          role: "container", size: "large",
          children: [{
            role: "section-padding", size: "large",
            children: [{
              tag: "div", key: "component",
              style: {
                base: { position: "relative", display: "flex", "flex-direction": "column", "justify-content": "space-between", "row-gap": "4rem", "min-height": "40rem" },
                lg: { "min-height": "50rem", "row-gap": "6rem" },
              },
              children: [
                {
                  tag: "div", key: "top-bar",
                  style: { base: { display: "flex", "justify-content": "center", "align-items": "center" } },
                  children: [{
                    tag: "div", key: "monogram", bind: "monogram", if: "showMonogram",
                    style: { base: { ...displayType({ "font-size": "1.125rem", "font-weight": "600", "letter-spacing": "0.08em", "text-transform": "uppercase" }), ...inverse } },
                  }],
                },
                {
                  tag: "div", key: "headline-wrap",
                  style: { base: { "max-width": "52rem" } },
                  children: [
                    heading({
                      tag: "h1",
                      type: displayType,
                      size: ["2.75rem", "4.25rem", "5.5rem"],
                      color: inverse,
                      attrs: { "data-blok-split": "rise" },
                      extra: { "font-weight": "700", "text-transform": "uppercase", "line-height": "0.94", "letter-spacing": "-0.03em" },
                    }),
                  ],
                },
                {
                  tag: "div", key: "footer-band",
                  style: { base: { position: "relative", "padding-top": "2rem" }, lg: { "padding-top": "2.5rem" } },
                  children: [
                    {
                      tag: "div", key: "rule-wrap", if: "showRule", decorative: true,
                      style: { base: { position: "absolute", top: "0", left: "0", right: "0", height: "1px" } },
                      children: [
                        hairline("rule", { top: "0", left: "-50vw", right: "-50vw" }, "token(line-inverse)"),
                        marker("node", { top: "0px", left: "0.25rem", color: "token(text-inverse)", size: "0.375rem" }),
                      ],
                    },
                    {
                      tag: "div", key: "story-grid",
                      style: {
                        base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "1.5rem", "column-gap": "0rem" },
                        lg: { "grid-template-columns": "1fr 1fr", "column-gap": "3rem" },
                      },
                      children: [
                        { tag: "div", key: "story-spacer", decorative: true, style: { base: { display: "none" }, lg: { display: "block" } } },
                        {
                          tag: "div", key: "story",
                          style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1rem", "max-width": "30rem" } },
                          children: [
                            { tag: "div", key: "story-title", bind: "storyTitle", style: { base: { ...bodyType({ "font-size": "0.9375rem", "font-weight": "500" }), ...inverse } } },
                            { tag: "p", key: "story-body", bind: "storyBody", style: { base: { ...bodyType({ "font-size": "0.875rem", "line-height": "1.6" }), color: "token(surface-muted)" } } },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            }],
          }],
        }],
      },
    ],
  },
};
