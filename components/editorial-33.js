// Monograph: a sticky framed architectural photograph on the left beside tall ruled chapters
// on the right; scrolling through each chapter crossfades the sticky plate.
import { themeBase, themeVariant } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, capsType, eyebrow, heading, marker, serifType } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "fg" },
  heading: { color: "fg" },
  "plate-meta": { color: "muted", "border-top-color": "line" },
  chapters: { "border-bottom-color": "line" },
  chapter: { "border-top-color": "line" },
  "chapter-num": { color: "muted" },
  "chapter-title": { color: "fg" },
  "chapter-text": { color: "muted" },
};
const t = (key) => themeBase("light", THEME[key]);
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1400&q=80`, alt });

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-33",
  prefix: "editorial33",
  name: "Monograph / Sticky spotlight",
  category: "editorial",
  description: "A sticky architectural plate framed by hairline markers on the left beside tall ruled chapters on the right that swap the photograph as you scroll.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Monograph 07" },
    heading: { type: "text", default: "Four studies in timber, limestone, and daylight." },
    image: { type: "image", default: photo("1600585152220-90363fe7e115", "White and oak kitchen island bathed in morning light") },
    plateLabel: { type: "text", default: "Archive plate — 1 : 20 Study" },
    chapters: {
      type: "list",
      fields: { num: "text", title: "text", text: "text", image: "image" },
      default: [
        { num: "I.", title: "Site & Orientation", text: "Before a wall is drawn, we track the low winter sun across the parcel and anchor the living room where the afternoon shadow lengthens.", image: photo("1600585152220-90363fe7e115", "Bright timber and stone interior bathed in morning light") },
        { num: "II.", title: "Timber & Stone", text: "Quarter-sawn white oak and honed Roman travertine share the same datum line, meeting with a three-millimetre shadow gap instead of trim.", image: photo("1565538810643-b5bdb714032a", "Honed marble counter and oak shelving") },
        { num: "III.", title: "Filtered Daylight", text: "Deep eaves and woven linen screens soften direct glare, turning harsh midday sun into even gallery light across lime-washed walls.", image: photo("1615529182904-14819c35db37", "Living room with woven lamps and sheer linen curtains") },
        { num: "IV.", title: "Quiet Joinery", text: "Storage disappears behind full-height flush panelling, leaving only the grain of the timber and the weight of solid bronze hardware.", image: photo("1618221195710-dd6b41faaea6", "Timber-panelled living room with brass floor lamp") },
      ],
    },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark", "accent"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading"] },
  },

  tree: {
    role: "section",
    style: { base: t("section") },
    children: [
      shell({
        tag: "div", key: "component", attrs: { "data-blok-spotlight": "" },
        style: { base: { display: "flex", "flex-direction": "column", "row-gap": "3rem" }, lg: { "row-gap": "4.5rem" } },
        children: [
          {
            tag: "div", key: "header",
            style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1.25rem", "max-width": "46rem" } },
            children: [
              eyebrow({ style: "slash", color: t("eyebrow") }),
              heading({ type: capsType, size: ["1.875rem", "2.5rem", "3rem"], color: t("heading") }),
            ],
          },
          {
            tag: "div", key: "layout",
            style: {
              base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "2.5rem", "column-gap": "0rem", "align-items": "start" },
              lg: { "grid-template-columns": "0.95fr 1.25fr", "column-gap": "4.5rem", "row-gap": "0rem" },
            },
            children: [
              {
                tag: "div", key: "figure-wrap",
                style: { base: { position: "relative", top: "0rem", display: "flex", "flex-direction": "column", "row-gap": "0.875rem" }, lg: { position: "sticky", top: "5rem" } },
                children: [
                  {
                    tag: "div", key: "figure", attrs: { "data-blok-spotlight-figure": "" },
                    style: { base: { position: "relative", overflow: "hidden", width: "100%", "aspect-ratio": "4 / 5" } },
                    children: [
                      { tag: "img", key: "figure-image", bind: "image", style: { base: { display: "block", width: "100%", height: "100%", "object-fit": "cover" } } },
                      marker("mark-tl", { top: "0.5rem", left: "0.5rem", color: "token(text-inverse)", size: "0.375rem" }),
                    ],
                  },
                  {
                    tag: "div", key: "plate-meta", bind: "plateLabel",
                    style: { base: { "padding-top": "0.75rem", "border-top-width": "1px", "border-top-style": "solid", "font-family": "token(font-mono)", "font-size": "0.6875rem", "letter-spacing": "0.08em", "text-transform": "uppercase", ...t("plate-meta") } },
                  },
                ],
              },
              {
                tag: "div", key: "chapters", repeat: "chapters",
                style: { base: { display: "flex", "flex-direction": "column", "border-bottom-width": "1px", "border-bottom-style": "solid", ...t("chapters") } },
                children: [{
                  tag: "div", key: "chapter", attrs: { "data-blok-spotlight-row": "", "data-blok-src": "=item.image.src", "data-blok-alt": "=item.image.alt" },
                  style: {
                    base: {
                      display: "flex", "flex-direction": "column", "row-gap": "1.25rem",
                      "padding-top": "2.25rem", "padding-bottom": "2.75rem",
                      "border-top-width": "1px", "border-top-style": "solid", ...t("chapter"),
                    },
                    lg: { "padding-top": "3.5rem", "padding-bottom": "6rem", "row-gap": "1.75rem" },
                  },
                  children: [
                    { tag: "div", key: "chapter-num", bind: "item.num", style: { base: { ...serifType({ "font-style": "italic", "font-size": "1.25rem", "line-height": "1" }), ...t("chapter-num") } } },
                    { tag: "h3", key: "chapter-title", bind: "item.title", style: { base: { ...serifType({ "font-size": "1.75rem", "line-height": "1.14" }), ...t("chapter-title") }, lg: { "font-size": "2.25rem" } } },
                    { tag: "p", key: "chapter-text", bind: "item.text", style: { base: { ...bodyType({ "font-size": "1rem", "line-height": "1.65", "max-width": "32rem" }), ...t("chapter-text") } } },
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
