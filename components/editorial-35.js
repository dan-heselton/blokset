// Interview: a sticky portrait framed with hairline markers on the left beside a serif heading
// and ruled reading passages on the right that illuminate individually on pointer or focus.
import { themeBase, themeVariant } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, eyebrow, heading, marker, serifType } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "fg" },
  caption: { color: "muted", "border-top-color": "line" },
  heading: { color: "fg" },
  passages: { "border-bottom-color": "line" },
  passage: { "border-top-color": "line" },
  "passage-prompt": { color: "muted" },
  "passage-body": { color: "fg" },
  "pull-quote": { color: "fg", "border-left-color": "glyph" },
};
const t = (key) => themeBase("light", THEME[key]);

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-35",
  prefix: "editorial35",
  name: "Interview / Reading deck",
  category: "editorial",
  description: "A sticky studio portrait beside a serif headline, an italic pull-quote, and ruled interview passages that brighten individually under the pointer.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Conversation" },
    heading: { type: "text", default: "“A quiet room is not empty. It is simply edited down to what belongs there.”" },
    showPullQuote: { type: "boolean", default: true },
    pullQuote: { type: "text", default: "Notes from an afternoon conversation with founder Clara Lindholm in Copenhagen." },
    image: {
      type: "image",
      default: { src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&q=80", alt: "Portrait of Clara Lindholm seated in a warm oak interior" },
    },
    caption: { type: "text", default: "Clara Lindholm — Copenhagen Studio, Autumn" },
    passages: {
      type: "list",
      fields: { prompt: "text", body: "text" },
      default: [
        { prompt: "01 / On beginning", body: "We rarely start with sketches. We spend the first week watching where light falls in the morning and how the wind crosses the courtyard." },
        { prompt: "02 / On materials", body: "If a material needs varnish to stay clean, we usually replace it with one that looks better once it has been touched for ten years." },
        { prompt: "03 / On scale", body: "Proportion does more emotional work than ornament. Lowering a ceiling by twenty centimetres over a dining table changes the whole evening." },
        { prompt: "04 / On restraint", body: "Most projects improve on the day we remove the last three ideas and let the timber ceiling and plaster wall carry the room." },
      ],
    },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading", "pull-quote"] },
  },

  tree: {
    role: "section",
    style: { base: t("section") },
    children: [
      shell({
        tag: "div", key: "component",
        style: {
          base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "3rem", "column-gap": "0rem", "align-items": "start" },
          lg: { "grid-template-columns": "0.85fr 1.35fr", "column-gap": "5rem", "row-gap": "0rem" },
        },
        children: [
          {
            tag: "div", key: "aside",
            style: { base: { position: "relative", top: "0rem", display: "flex", "flex-direction": "column", "row-gap": "1rem" }, lg: { position: "sticky", top: "5rem" } },
            children: [
              {
                tag: "div", key: "portrait-frame",
                style: { base: { position: "relative", overflow: "hidden", "aspect-ratio": "4 / 5" } },
                children: [
                  { tag: "img", key: "image", bind: "image", attrs: { "data-blok-reveal": "clip" }, style: { base: { display: "block", width: "100%", height: "100%", "object-fit": "cover" } } },
                  marker("mark-br", { top: "94%", left: "94%", color: "token(text-inverse)", size: "0.375rem" }),
                ],
              },
              {
                tag: "div", key: "caption", bind: "caption",
                style: { base: { "padding-top": "0.75rem", "border-top-width": "1px", "border-top-style": "solid", ...serifType({ "font-style": "italic", "font-size": "0.9375rem", "line-height": "1.4" }), ...t("caption") } },
              },
            ],
          },
          {
            tag: "div", key: "main",
            style: { base: { display: "flex", "flex-direction": "column", "row-gap": "2.5rem" }, lg: { "row-gap": "3.5rem" } },
            children: [
              {
                tag: "div", key: "header",
                style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1.5rem" } },
                children: [
                  eyebrow({ style: "slash", color: t("eyebrow") }),
                  heading({ type: serifType, size: ["1.875rem", "2.5rem", "3rem"], color: t("heading"), extra: { "line-height": "1.12" } }),
                  {
                    tag: "p", key: "pull-quote", bind: "pullQuote", if: "showPullQuote",
                    style: { base: { "margin-top": "0", "margin-bottom": "0", "padding-left": "1.25rem", "border-left-width": "2px", "border-left-style": "solid", ...serifType({ "font-style": "italic", "font-size": "1.125rem", "line-height": "1.45" }), ...t("pull-quote") } },
                  },
                ],
              },
              {
                tag: "div", key: "passages", repeat: "passages", attrs: { "data-blok-read": "" },
                style: { base: { display: "flex", "flex-direction": "column", "border-bottom-width": "1px", "border-bottom-style": "solid", ...t("passages") } },
                children: [{
                  tag: "div", key: "passage", attrs: { "data-blok-read-line": "" },
                  style: {
                    base: {
                      display: "grid", "grid-template-columns": "1fr", "row-gap": "0.625rem", "column-gap": "0rem",
                      "padding-top": "1.5rem", "padding-bottom": "1.5rem",
                      "border-top-width": "1px", "border-top-style": "solid", cursor: "pointer", ...t("passage"),
                    },
                    md: { "grid-template-columns": "10rem 1fr", "column-gap": "2rem", "row-gap": "0rem" },
                  },
                  children: [
                    { tag: "div", key: "passage-prompt", bind: "item.prompt", style: { base: { "font-family": "token(font-mono)", "font-size": "0.75rem", "line-height": "1.5", "letter-spacing": "0.06em", "text-transform": "uppercase", ...t("passage-prompt") } } },
                    { tag: "p", key: "passage-body", bind: "item.body", style: { base: { ...bodyType({ "font-size": "1.0625rem", "line-height": "1.6" }), ...t("passage-body") } } },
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
