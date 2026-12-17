// About: a photograph framed with thin line-art and an italic caption, beside two serif statements
// and a portrait quote card.
import { radius, themeBase, themeVariant, pad } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, eyebrow, fill, hairline, heading, marker, ring, serifType, shade, sizes } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "muted" },
  heading: { color: "fg" },
  support: { color: "fg" },
  card: { "background-color": "panel" },
  quote: { color: "fg" },
  name: { color: "fg" },
  role: { color: "muted" },
};
const t = (key) => themeBase("light", THEME[key]);
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1600&q=80`, alt });

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-10",
  prefix: "editorial10",
  name: "About / Framed quote",
  category: "editorial",
  description: "A photograph framed with thin line-art and an italic caption, beside two serif statements and a quote card with a portrait.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "About us" },
    heading: { type: "text", default: "Fieldhouse is a design-led studio making weddings and private gatherings with clarity and intention." },
    showSupport: { type: "boolean", default: true, description: "Show the second statement." },
    support: { type: "text", default: "The work is about how a room is composed, which materials earn a place in it, and how the space changes the way people feel." },
    image: { type: "image", default: photo("1490750967868-88aa4486c946", "Orange poppies in a sunlit field") },
    showLineArt: { type: "boolean", default: true, description: "Draw the arcs, rule, and markers over the photograph." },
    showCaption: { type: "boolean", default: true },
    caption: { type: "text", default: "Considered" },
    showQuote: { type: "boolean", default: true, description: "Show the quote card." },
    quote: {
      type: "text",
      default: "“A gathering is not a schedule. It is a feeling we shape on purpose, so people have room to be present with each other.”",
    },
    showPortrait: { type: "boolean", default: true },
    portrait: { type: "image", default: photo("1500648767791-00dcc994a43e", "Portrait of a young man in a light shirt") },
    name: { type: "text", default: "Theo Marlowe" },
    role: { type: "text", default: "Founder, Fieldhouse" },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark"], map: THEME }),
    "image-side": {
      label: "Image side",
      default: "left",
      options: {
        left: null,
        right: { label: "Right", styles: { component: { base: { "flex-direction": "column" }, lg: { "flex-direction": "row-reverse" } } } },
      },
    },
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.1, targets: ["eyebrow", "heading", "support", "card"] },
  },

  tree: {
    role: "section",
    style: { base: t("section") },
    children: [
      shell({
        tag: "div", key: "component",
        style: {
          base: { display: "flex", "flex-direction": "column", "row-gap": "2.5rem", "column-gap": "0rem", "align-items": "stretch" },
          lg: { "flex-direction": "row", "column-gap": "3rem", "row-gap": "0rem" },
        },
        children: [
          {
            tag: "div", key: "media", attrs: { "data-blok-reveal": "clip" },
            style: {
              base: { position: "relative", overflow: "hidden", "min-height": "22rem", "flex-grow": "1", "flex-shrink": "1", "flex-basis": "0%", ...radius("token(radius-card)") },
              md: { "min-height": "30rem" },
              lg: { "min-height": "36rem" },
            },
            children: [
              fill("image", "image"),
              shade("tint", "to bottom", "token(shade-clear), token(shade-mid)"),
              {
                tag: "div", key: "line-art", if: "showLineArt", decorative: true,
                style: { base: { position: "absolute", top: "0", right: "0", bottom: "0", left: "0" } },
                children: [
                  ring("arc-top", { top: "-14rem", left: "14%", width: "72%", height: "20rem" }, { sides: ["bottom"] }),
                  hairline("rule", { top: "22%", left: "12%", width: "62%" }),
                  ring("arc-bottom", { bottom: "-16rem", left: "12%", width: "80%", height: "28rem" }, { sides: ["top", "left", "right"] }),
                  marker("marker-top", { top: "22%", left: "12%" }),
                  marker("marker-bottom", { top: "70%", left: "12%" }),
                ],
              },
              {
                tag: "div", key: "caption-row", if: "showCaption",
                style: { base: { position: "absolute", top: "46%", left: "12%", display: "flex", "align-items": "center", "column-gap": "0.75rem" } },
                children: [
                  {
                    tag: "div", key: "caption", bind: "caption",
                    style: { ...sizes(["1.75rem", "2.25rem"]), base: { ...serifType({ "font-style": "italic", "line-height": "1" }), "font-size": "1.75rem", color: "token(text-inverse)" } },
                  },
                  { tag: "div", key: "caption-glyph", text: "✳", decorative: true, style: { base: { "font-size": "1.5rem", "line-height": "1", color: "token(accent)" } } },
                ],
              },
            ],
          },
          {
            tag: "div", key: "copy",
            style: {
              base: { display: "flex", "flex-direction": "column", "justify-content": "space-between", "row-gap": "2.5rem", "flex-grow": "1", "flex-shrink": "1", "flex-basis": "0%" },
            },
            children: [
              {
                tag: "div", key: "statements",
                style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1.5rem" } },
                children: [
                  eyebrow({ style: "italic", color: t("eyebrow") }),
                  heading({ size: ["1.875rem", "2.25rem", "2.5rem"], color: t("heading"), extra: { "line-height": "1.2", "letter-spacing": "-0.01em" } }),
                  heading({ key: "support", bind: "support", tag: "p", size: ["1.375rem", "1.75rem", "1.875rem"], color: t("support"), extra: { "line-height": "1.3", "letter-spacing": "-0.005em" } }),
                ].map((node) => (node.key === "support" ? { ...node, if: "showSupport" } : node)),
              },
              {
                tag: "div", key: "card", if: "showQuote",
                style: {
                  base: { display: "flex", "flex-direction": "column", "row-gap": "1.25rem", "column-gap": "1.5rem", "align-items": "stretch", ...pad("1rem"), ...radius("token(radius-card)"), ...t("card") },
                  md: { "flex-direction": "row", "align-items": "stretch" },
                },
                children: [
                  {
                    tag: "img", key: "portrait", bind: "portrait", if: "showPortrait",
                    style: {
                      base: { display: "block", width: "100%", "max-width": "100%", height: "14rem", "object-fit": "cover", "flex-shrink": "0", ...radius("0.75rem") },
                      md: { width: "11rem", "max-width": "11rem", height: "11rem" },
                    },
                  },
                  {
                    tag: "div", key: "card-copy",
                    style: { base: { display: "flex", "flex-direction": "column", "justify-content": "space-between", "row-gap": "1.25rem", "padding-top": "0.25rem", "padding-bottom": "0.25rem", "padding-right": "0.5rem" } },
                    children: [
                      { tag: "p", key: "quote", bind: "quote", style: { base: { ...serifType({ "font-style": "italic", "font-size": "1.1875rem", "line-height": "1.45", "letter-spacing": "0" }), ...t("quote") } } },
                      {
                        tag: "div", key: "person",
                        style: { base: { display: "flex", "flex-direction": "column", "row-gap": "0.25rem" } },
                        children: [
                          { tag: "div", key: "name", bind: "name", style: { base: { ...bodyType({ "font-size": "0.9375rem", "line-height": "1.3", "font-weight": "500" }), ...t("name") } } },
                          { tag: "div", key: "role", bind: "role", style: { base: { ...bodyType({ "font-size": "0.8125rem", "line-height": "1.3" }), ...t("role") } } },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      }),
    ],
  },
};
