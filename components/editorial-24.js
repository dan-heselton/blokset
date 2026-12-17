// Partnership: a full-bleed architectural photograph divided by hairline grid rules, with a
// framed serif headline top-right and a rounded-top tray of three capabilities along the bottom.
import { inset0, pad, radius, themeBase, themeVariant } from "./_lib/themes.js";
import { bodyType, columnRule, eyebrow, hairline, heading, serifType, shade } from "./_lib/editorial.js";

const THEME = {
  tray: { "background-color": "bg", color: "fg" },
  "pillar-title": { color: "fg" },
  "pillar-text": { color: "muted" },
};
const t = (key) => themeBase("dark", THEME[key]);
const inverse = { color: "token(text-inverse)" };

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-24",
  prefix: "editorial24",
  name: "Partnership / Architectural grid",
  category: "editorial",
  description: "A full-bleed architectural photograph crossed by faint grid rules, with a serif headline top-right and a rounded tray of three capabilities along the bottom.",

  props: {
    image: {
      type: "image", priority: true,
      default: { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=2000&q=80", alt: "A timber and concrete courtyard residence in afternoon shadow" },
    },
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Developer Partnership" },
    heading: { type: "text", default: "Shaping How a Development Enters the Market." },
    showRules: { type: "boolean", default: true, description: "Draw the architectural grid lines over the photograph." },
    pillars: {
      type: "list",
      fields: { title: "text", text: "text" },
      default: [
        { title: "Project Positioning", text: "Defining what a development stands for in its market, before the first unit is shown." },
        { title: "Property Storytelling", text: "Giving the same consideration to how a project is presented as to how it was designed." },
        { title: "Marketing Direction", text: "A considered direction across every touchpoint, so the finished architecture is understood on its own terms." },
      ],
    },
  },

  variants: {
    theme: themeVariant({ default: "dark", options: ["dark", "light"], map: THEME, label: "Tray theme" }),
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
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading"] },
    reveal: { preset: "fade-up", targets: ["pillar"] },
    scroll: { preset: "parallax", targets: ["media"], strength: 0.1 },
  },

  tree: {
    role: "section",
    style: { base: { position: "relative", isolation: "isolate", overflow: "hidden", "background-color": "token(ink)" } },
    children: [
      {
        tag: "div", key: "media",
        style: { base: { position: "absolute", top: "-8%", right: "0", bottom: "-8%", left: "0", "z-index": "-1" } },
        children: [
          { tag: "img", key: "image", bind: "image", style: { base: { ...inset0, width: "100%", height: "100%", "object-fit": "cover" } } },
          shade("shade", "to bottom", "token(shade-mid), token(shade-clear) 42%, token(shade-strong)"),
        ],
      },
      {
        tag: "div", key: "rules", if: "showRules", decorative: true,
        style: { base: { ...inset0, "pointer-events": "none" } },
        children: [
          columnRule("rule-left", "12%", "token(line-inverse)"),
          columnRule("rule-mid-a", "40%", "token(line-inverse)"),
          columnRule("rule-mid-b", "68%", "token(line-inverse)"),
          columnRule("rule-right", "88%", "token(line-inverse)"),
          hairline("rule-top", { top: "14rem", left: "0", right: "0" }, "token(line-inverse)"),
        ],
      },
      {
        role: "gutter",
        children: [{
          role: "container", size: "large",
          children: [{
            tag: "div", key: "component",
            style: {
              base: { position: "relative", display: "flex", "flex-direction": "column", "justify-content": "space-between", "row-gap": "6rem", "padding-top": "3.5rem", "min-height": "38rem" },
              lg: { "padding-top": "5rem", "row-gap": "12rem", "min-height": "50rem" },
            },
            children: [
              {
                tag: "div", key: "top",
                style: {
                  base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "2rem", "column-gap": "0rem", "align-items": "start" },
                  lg: { "grid-template-columns": "repeat(3, minmax(0, 1fr))", "column-gap": "2.5rem" },
                },
                children: [
                  {
                    tag: "div", key: "eyebrow-wrap",
                    style: { base: { "padding-top": "0.5rem" } },
                    children: [eyebrow({ style: "glyph", color: inverse, glyphColor: inverse })],
                  },
                  {
                    tag: "div", key: "spacer", decorative: true,
                    style: { base: { display: "none" }, lg: { display: "block" } },
                  },
                  {
                    tag: "div", key: "heading-frame",
                    style: {
                      base: {
                        "background-color": "token(shade-mid)",
                        "border-top-left-radius": "2rem", "border-top-right-radius": "0.25rem", "border-bottom-left-radius": "0.25rem", "border-bottom-right-radius": "0.25rem",
                        ...pad({ top: "1.5rem", right: "1.5rem", bottom: "1.75rem", left: "1.5rem" }),
                      },
                      lg: {
                        "border-top-left-radius": "2.75rem",
                        ...pad({ top: "2rem", right: "2rem", bottom: "2.25rem", left: "2.25rem" }),
                      },
                    },
                    children: [
                      heading({ type: serifType, size: ["2rem", "2.5rem", "3rem"], color: inverse, extra: { "line-height": "1.08", "letter-spacing": "-0.02em" } }),
                    ],
                  },
                ],
              },
              {
                tag: "div", key: "tray",
                style: {
                  base: {
                    "border-top-left-radius": "1.75rem", "border-top-right-radius": "1.75rem",
                    "border-bottom-left-radius": "0rem", "border-bottom-right-radius": "0rem",
                    ...pad({ top: "2.25rem", right: "1.5rem", bottom: "2.75rem", left: "1.5rem" }),
                    ...t("tray"),
                  },
                  lg: {
                    "border-top-left-radius": "2.75rem", "border-top-right-radius": "2.75rem",
                    ...pad({ top: "3rem", right: "3.25rem", bottom: "4rem", left: "3.25rem" }),
                  },
                },
                children: [{
                  tag: "div", key: "pillars", repeat: "pillars",
                  style: {
                    base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "2rem", "column-gap": "0rem" },
                    md: { "grid-template-columns": "repeat(3, minmax(0, 1fr))", "column-gap": "2.5rem", "row-gap": "0rem" },
                    lg: { "column-gap": "3.5rem" },
                  },
                  children: [{
                    tag: "div", key: "pillar",
                    style: { base: { display: "flex", "flex-direction": "column", "row-gap": "0.875rem" } },
                    children: [
                      {
                        tag: "h3", key: "pillar-title", bind: "item.title",
                        style: { base: { ...serifType({ "font-size": "1.5rem", "line-height": "1.18", "letter-spacing": "-0.015em" }), ...t("pillar-title") }, lg: { "font-size": "1.75rem" } },
                      },
                      {
                        tag: "p", key: "pillar-text", bind: "item.text",
                        style: { base: { ...bodyType({ "font-size": "0.9375rem", "line-height": "1.6", "max-width": "22rem" }), ...t("pillar-text") } },
                      },
                    ],
                  }],
                }],
              },
            ],
          }],
        }],
      },
    ],
  },
};
