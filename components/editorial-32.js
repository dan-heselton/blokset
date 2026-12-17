// Stage: a full-bleed architectural curtain slider where each slide pairs a wiping backdrop
// photograph with an inset floating detail plate, chapter selector rail, and live counter.
import { inset0, pad, themeBase, themeVariant } from "./_lib/themes.js";
import { bodyType, columnRule, eyebrow, hairline, serifType, shade } from "./_lib/editorial.js";

const THEME = {
  "fg-frame": { "background-color": "bg", color: "fg" },
  "fg-caption": { color: "muted" },
};
const t = (key) => themeBase("light", THEME[key]);
const inverse = { color: "token(text-inverse)" };
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=2000&q=80`, alt });
const detail = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1400&q=80`, alt });

const ctrl = {
  display: "flex", "align-items": "center", "justify-content": "center",
  width: "2.75rem", height: "2.75rem", cursor: "pointer", "user-select": "none",
  "border-top-width": "1px", "border-right-width": "1px", "border-bottom-width": "1px", "border-left-width": "1px",
  "border-top-style": "solid", "border-right-style": "solid", "border-bottom-style": "solid", "border-left-style": "solid",
  "border-top-color": "token(line-inverse)", "border-right-color": "token(line-inverse)",
  "border-bottom-color": "token(line-inverse)", "border-left-color": "token(line-inverse)",
  "border-top-left-radius": "999px", "border-top-right-radius": "999px",
  "border-bottom-left-radius": "999px", "border-bottom-right-radius": "999px",
  "font-size": "1rem", "line-height": "1", ...inverse,
};

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-32",
  prefix: "editorial32",
  name: "Stage / Curtain diptych",
  category: "editorial",
  description: "A dual-layer editorial curtain slider pairing a full-bleed wiping photograph with a floating framed detail plate, live counter, and clickable chapter index.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Monograph Chapters" },
    showRules: { type: "boolean", default: true, description: "Draw hairline grid lines over the stage." },
    chapters: {
      type: "list",
      fields: { title: "text", summary: "text", plateLabel: "text", image: "image", detail: "image" },
      default: [
        {
          title: "The Courtyard House",
          summary: "Cedar eaves overhang a quiet gravel court, letting afternoon shadow draw the room before a single lamp is lit.",
          plateLabel: "Plate 01 — Cedar & Gravel",
          image: photo("1600585154340-be6161a56a0c", "Modern timber courtyard house set behind oak trees"),
          detail: detail("1545569341-9eb8b30979d9", "Sliding timber doors framing a moss courtyard"),
        },
        {
          title: "Pavilion in Tivoli",
          summary: "Honed travertine slabs meet floor-to-ceiling bronze glazing along a single continuous datum line.",
          plateLabel: "Plate 02 — Travertine Study",
          image: photo("1600596542815-ffad4c1539a9", "White architectural villa overlooking still pool water"),
          detail: detail("1565538810643-b5bdb714032a", "Honed stone counter and oak joinery"),
        },
        {
          title: "Bredgade Salon",
          summary: "Soap-finished oak panelling wraps an urban reading room built around acoustic stillness and low furniture.",
          plateLabel: "Plate 03 — Soap-Finished Oak",
          image: photo("1618221195710-dd6b41faaea6", "Oak-panelled salon with low leather stools and brass lamp"),
          detail: detail("1503602642458-232111445657", "Turned pale ash stool against mineral wall"),
        },
        {
          title: "Oslo Conservatory",
          summary: "Sheer Belgian linen and bent rattan diffuse northern winter glare into soft gallery light.",
          plateLabel: "Plate 04 — Filtered North Light",
          image: photo("1615529182904-14819c35db37", "Living room with woven pendants and sheer curtains"),
          detail: detail("1519710164239-da123dc03ef4", "Sunlit corner with wooden chair and plaster wall"),
        },
      ],
    },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark"], map: THEME, label: "Plate frame" }),
    overlay: {
      label: "Overlay",
      default: "medium",
      options: {
        subtle: { label: "Subtle", styles: { "bg-shade": { base: { "background-image": "linear-gradient(to right, token(shade-mid), token(shade-clear) 60%)" } } } },
        medium: null,
        strong: { label: "Strong", styles: { "bg-shade": { base: { "background-image": "linear-gradient(to right, token(shade-strong), token(shade-mid) 65%)" } } } },
      },
    },
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "controls"] },
  },

  tree: {
    role: "section",
    attrs: { "data-blok-stage": "" },
    style: {
      base: { position: "relative", isolation: "isolate", overflow: "hidden", "background-color": "token(ink)", "min-height": "42rem" },
      lg: { "min-height": "52rem" },
    },
    children: [
      {
        tag: "div", key: "slides", repeat: "chapters",
        style: { base: { ...inset0, "z-index": "1" } },
        children: [{
          tag: "div", key: "slide", attrs: { "data-blok-stage-slide": "" },
          style: { base: { ...inset0, display: "flex", "align-items": "stretch" } },
          children: [
            {
              tag: "div", key: "bg-wrap", attrs: { "data-blok-stage-bg": "" },
              style: { base: { ...inset0, "z-index": "1", overflow: "hidden" } },
              children: [
                { tag: "img", key: "bg-image", bind: "item.image", style: { base: { ...inset0, width: "100%", height: "100%", "object-fit": "cover" } } },
                shade("bg-shade", "to right", "token(shade-strong), token(shade-mid) 52%, token(shade-clear)"),
              ],
            },
            {
              role: "gutter",
              children: [{
                role: "container", size: "large",
                children: [{
                  tag: "div", key: "slide-inner",
                  style: {
                    base: {
                      position: "relative", "z-index": "2", display: "grid", "grid-template-columns": "1fr",
                      "row-gap": "2rem", "column-gap": "0rem", "align-items": "end", "padding-top": "7rem", "padding-bottom": "7.5rem", "min-height": "42rem",
                    },
                    lg: { "grid-template-columns": "1.2fr 0.8fr", "column-gap": "4rem", "align-items": "center", "padding-top": "6rem", "padding-bottom": "6rem", "min-height": "52rem" },
                  },
                  children: [
                    {
                      tag: "div", key: "copy", attrs: { "data-blok-stage-copy": "" },
                      style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1.25rem", "max-width": "34rem" } },
                      children: [
                        { tag: "div", key: "slide-num", bind: "@index", style: { base: { ...serifType({ "font-style": "italic", "font-size": "1.5rem", "line-height": "1" }), color: "token(surface-muted)" } } },
                        { tag: "h3", key: "slide-title", bind: "item.title", style: { base: { ...serifType({ "font-size": "2.25rem", "line-height": "1.05", "letter-spacing": "-0.02em" }), ...inverse }, lg: { "font-size": "3.75rem" } } },
                        { tag: "p", key: "slide-summary", bind: "item.summary", style: { base: { ...bodyType({ "font-size": "1rem", "line-height": "1.6", "max-width": "28rem" }), color: "token(surface-muted)" } } },
                      ],
                    },
                    {
                      tag: "div", key: "fg-wrap",
                      style: { base: { display: "none", "justify-content": "flex-start" }, lg: { display: "flex", "justify-content": "flex-end" } },
                      children: [{
                        tag: "div", key: "fg-frame", attrs: { "data-blok-stage-fg": "" },
                        style: {
                          base: {
                            display: "flex", "flex-direction": "column", "row-gap": "0.75rem", width: "20rem",
                            ...pad("0.75rem"), ...t("fg-frame"),
                          },
                        },
                        children: [
                          { tag: "img", key: "fg-image", bind: "item.detail", style: { base: { display: "block", width: "100%", "aspect-ratio": "3 / 4", "object-fit": "cover" } } },
                          { tag: "div", key: "fg-caption", bind: "item.plateLabel", style: { base: { "font-family": "token(font-mono)", "font-size": "0.6875rem", "letter-spacing": "0.06em", "text-transform": "uppercase", ...t("fg-caption") } } },
                        ],
                      }],
                    },
                  ],
                }],
              }],
            },
          ],
        }],
      },
      {
        tag: "div", key: "rules", if: "showRules", decorative: true,
        style: { base: { ...inset0, "z-index": "4", "pointer-events": "none" } },
        children: [
          columnRule("rule-mid", "56%", "token(line-inverse)"),
          hairline("rule-top", { top: "5.25rem", left: "0", right: "0" }, "token(line-inverse)"),
        ],
      },
      {
        tag: "div", key: "chrome",
        style: { base: { ...inset0, "z-index": "5", "pointer-events": "none" } },
        children: [{
          role: "gutter",
          children: [{
            role: "container", size: "large",
            children: [{
              tag: "div", key: "hud",
              style: {
                base: { display: "flex", "flex-direction": "column", "justify-content": "space-between", "min-height": "42rem", "padding-top": "1.75rem", "padding-bottom": "2rem" },
                lg: { "min-height": "52rem", "padding-top": "2rem", "padding-bottom": "2.5rem" },
              },
              children: [
                {
                  tag: "div", key: "hud-top",
                  style: { base: { display: "flex", "justify-content": "space-between", "align-items": "center", "pointer-events": "auto" } },
                  children: [
                    eyebrow({ style: "slash", color: inverse }),
                    { tag: "div", key: "count", text: "01 / 04", attrs: { "data-blok-stage-count": "" }, style: { base: { ...serifType({ "font-style": "italic", "font-size": "1.5rem", "line-height": "1" }), ...inverse } } },
                  ],
                },
                {
                  tag: "div", key: "controls",
                  style: { base: { display: "flex", "justify-content": "space-between", "align-items": "center", "column-gap": "1.5rem", "pointer-events": "auto" } },
                  children: [
                    {
                      tag: "div", key: "tabs", repeat: "chapters",
                      style: { base: { display: "flex", "align-items": "center", "column-gap": "1.25rem", "flex-wrap": "wrap" } },
                      children: [{
                        tag: "div", key: "tab", bind: "@index", attrs: { "data-blok-stage-go": "" },
                        style: { base: { "font-family": "token(font-mono)", "font-size": "0.8125rem", "letter-spacing": "0.1em", cursor: "pointer", "padding-top": "0.25rem", "padding-bottom": "0.25rem", ...inverse } },
                      }],
                    },
                    {
                      tag: "div", key: "arrows",
                      style: { base: { display: "flex", "align-items": "center", "column-gap": "0.625rem" } },
                      children: [
                        { tag: "div", key: "prev", text: "←", attrs: { "data-blok-stage-prev": "" }, style: { base: ctrl } },
                        { tag: "div", key: "next", text: "→", attrs: { "data-blok-stage-next": "" }, style: { base: ctrl } },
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
