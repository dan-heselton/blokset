// Services: a full-bleed architectural kitchen photograph with a top eyebrow and heading,
// anchoring a light numbered index card on the bottom-left and a framed detail photo on the bottom-right.
import { inset0, pad, themeBase, themeVariant } from "./_lib/themes.js";
import { bodyType, displayType, hairline, heading, shade } from "./_lib/editorial.js";

const THEME = {
  card: { "background-color": "bg", color: "fg" },
  "card-heading": { color: "fg" },
  "card-intro": { color: "muted" },
  rows: { "border-bottom-color": "line" },
  row: { "border-top-color": "line" },
  "row-title": { color: "fg" },
  "row-index": { color: "muted" },
  frame: { "background-color": "bg" },
};
const t = (key) => themeBase("light", THEME[key]);
const inverse = { color: "token(text-inverse)" };
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1800&q=80`, alt });

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-30",
  prefix: "editorial30",
  name: "Services / Inset index",
  category: "editorial",
  description: "A full-bleed architectural photograph with a floating numbered service card on the bottom-left and a white-framed companion photograph on the bottom-right that swaps on hover.",

  props: {
    image: {
      type: "image", priority: true,
      default: photo("1600489000022-c2086d79f9d4", "Dark timber cabinetry and honed marble kitchen island"),
    },
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "What We Create" },
    heading: { type: "text", default: "Tailored Environments For Modern Living" },
    cardHeading: { type: "text", default: "Spaces Designed With Intention" },
    showCardIntro: { type: "boolean", default: true },
    cardIntro: { type: "text", default: "From private residences to hospitality environments, we create thoughtfully considered interiors and bespoke furniture that balance timeless aesthetics, functionality, and craftsmanship." },
    frameImage: {
      type: "image",
      default: photo("1565538810643-b5bdb714032a", "Close architectural study of a marble island and warm oak shelving"),
    },
    services: {
      type: "list",
      fields: { title: "text", image: "image" },
      default: [
        { title: "Private Residences", image: photo("1565538810643-b5bdb714032a", "Marble kitchen island and oak shelves in warm light") },
        { title: "Luxury Villas", image: photo("1600596542815-ffad4c1539a9", "White modernist villa overlooking a quiet pool") },
        { title: "Hospitality", image: photo("1517248135467-4c7edcad34c4", "Atmospheric timber dining room with warm pendant lights") },
        { title: "Commercial Interiors", image: photo("1497366216548-37526070297c", "Minimal studio office with long timber tables") },
      ],
    },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark"], map: THEME, label: "Card theme" }),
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
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading", "card", "frame"] },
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
          shade("shade", "to bottom", "token(shade-mid), token(shade-clear) 45%, token(shade-strong)"),
        ],
      },
      {
        role: "gutter",
        children: [{
          role: "container", size: "large",
          children: [{
            tag: "div", key: "component", attrs: { "data-blok-swap": "" },
            style: {
              base: { position: "relative", display: "flex", "flex-direction": "column", "justify-content": "space-between", "row-gap": "6rem", "padding-top": "2rem", "padding-bottom": "2rem" },
              lg: { "row-gap": "14rem", "padding-top": "2.5rem", "padding-bottom": "2.5rem" },
            },
            children: [
              {
                tag: "div", key: "top",
                style: { base: { position: "relative", "padding-top": "1.5rem", display: "flex", "flex-direction": "column", "row-gap": "1rem", "max-width": "26rem" } },
                children: [
                  hairline("top-rule", { top: "0", left: "0", right: "-75vw" }, "token(line-inverse)"),
                  {
                    tag: "div", key: "eyebrow", bind: "eyebrow", if: "showEyebrow",
                    style: { base: { ...bodyType({ "font-size": "0.8125rem", "line-height": "1.3" }), color: "token(surface-muted)" } },
                  },
                  heading({ type: displayType, size: ["1.5rem", "1.75rem", "2rem"], color: inverse, extra: { "font-weight": "400", "line-height": "1.18" } }),
                ],
              },
              {
                tag: "div", key: "bottom",
                style: {
                  base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "1.25rem", "column-gap": "0rem", "align-items": "stretch" },
                  lg: { "grid-template-columns": "1.55fr 1fr", "column-gap": "1.25rem", "row-gap": "0rem" },
                },
                children: [
                  {
                    tag: "div", key: "card",
                    style: {
                      base: { display: "flex", "flex-direction": "column", "justify-content": "space-between", "row-gap": "3rem", ...pad("1.5rem"), ...t("card") },
                      lg: { ...pad("2.5rem"), "row-gap": "5rem" },
                    },
                    children: [
                      {
                        tag: "div", key: "card-head",
                        style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1.25rem", "max-width": "28rem" } },
                        children: [
                          {
                            tag: "h3", key: "card-heading", bind: "cardHeading",
                            style: { base: { ...displayType({ "font-size": "1.625rem", "font-weight": "400", "line-height": "1.12", "letter-spacing": "-0.02em" }), ...t("card-heading") }, lg: { "font-size": "2rem" } },
                          },
                          {
                            tag: "p", key: "card-intro", bind: "cardIntro", if: "showCardIntro",
                            style: { base: { ...bodyType({ "font-size": "0.875rem", "line-height": "1.55" }), ...t("card-intro") } },
                          },
                        ],
                      },
                      {
                        tag: "div", key: "rows", repeat: "services",
                        style: { base: { display: "flex", "flex-direction": "column", "border-bottom-width": "1px", "border-bottom-style": "solid", ...t("rows") } },
                        children: [{
                          tag: "div", key: "row", attrs: { "data-blok-swap-row": "", "data-blok-src": "=item.image.src", "data-blok-alt": "=item.image.alt" },
                          style: {
                            base: {
                              display: "flex", "justify-content": "space-between", "align-items": "baseline", "column-gap": "2rem",
                              cursor: "pointer", "padding-top": "1.125rem", "padding-bottom": "1.125rem",
                              "border-top-width": "1px", "border-top-style": "solid", ...t("row"),
                            },
                          },
                          children: [
                            { tag: "div", key: "row-title", bind: "item.title", style: { base: { ...bodyType({ "font-size": "0.9375rem", "line-height": "1.3" }), ...t("row-title") } } },
                            { tag: "div", key: "row-index", bind: "@index", style: { base: { "font-family": "token(font-mono)", "font-size": "0.8125rem", "line-height": "1", ...t("row-index") } } },
                          ],
                        }],
                      },
                    ],
                  },
                  {
                    tag: "div", key: "frame", attrs: { "data-blok-swap-figure": "" },
                    style: { base: { ...pad("0.75rem"), display: "flex", "align-items": "stretch", ...t("frame") } },
                    children: [{
                      tag: "img", key: "frame-image", bind: "frameImage",
                      style: { base: { display: "block", width: "100%", height: "100%", "min-height": "20rem", "object-fit": "cover" } },
                    }],
                  },
                ],
              },
            ],
          }],
        }],
      },
    ],
  },
};
