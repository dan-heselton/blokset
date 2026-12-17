// Services: a serif heading, an intro, and a photograph cut into two half-discs on the left;
// four cards on the right, each with its own geometric mark built from half-discs.
import { radius, themeBase, themeVariant, pad } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, eyebrow, heading, serifType } from "./_lib/editorial.js";

const CARD_KEYS = [1, 2, 3, 4];
const THEME = {
  section: { "background-color": "bg", color: "fg" },
  "eyebrow-label": { color: "fg" },
  heading: { color: "fg" },
  intro: { color: "muted" },
  ...Object.fromEntries(CARD_KEYS.flatMap((n) => [
    [`card-${n}`, { "background-color": "panel" }],
    [`card-${n}-title`, { color: "fg" }],
    [`card-${n}-text`, { color: "muted" }],
  ])),
  ...Object.fromEntries(CARD_KEYS.flatMap((n) => ["a", "b"].map((p) => [`mark-${n}-${p}`, { "background-color": "fg" }]))),
};
const t = (key) => themeBase("light", THEME[key]);

const half = (bulge) => ({
  right: { "border-top-right-radius": "999px", "border-bottom-right-radius": "999px" },
  left: { "border-top-left-radius": "999px", "border-bottom-left-radius": "999px" },
  down: { "border-bottom-left-radius": "999px", "border-bottom-right-radius": "999px" },
  up: { "border-top-left-radius": "999px", "border-top-right-radius": "999px" },
}[bulge]);

// Each mark is two pieces: [direction, [bulge, width, height] × 2]
const MARKS = {
  1: ["row", [["right", "50%", "100%"], ["left", "50%", "100%"]]],
  2: ["row", [["right", "62%", "100%"], ["right", "38%", "78%"]]],
  3: ["column", [["down", "100%", "50%"], ["up", "100%", "50%"]]],
  4: ["row", [["left", "38%", "78%"], ["left", "62%", "100%"]]],
};

const mark = (n) => {
  const [direction, pieces] = MARKS[n];
  return {
    tag: "div", key: `mark-${n}`, decorative: true,
    style: { base: { display: "flex", "flex-direction": direction, "align-items": "center", width: "4.5rem", height: "4.5rem" }, lg: { width: "5.75rem", height: "5.75rem" } },
    children: pieces.map(([bulge, width, height], i) => ({
      tag: "div", key: `mark-${n}-${i ? "b" : "a"}`,
      style: { base: { width, height, "flex-shrink": "0", ...half(bulge), ...t(`mark-${n}-${i ? "b" : "a"}`) } },
    })),
  };
};

const card = (n) => ({
  tag: "div", key: `card-${n}`,
  style: {
    base: { display: "flex", "flex-direction": "column", "justify-content": "space-between", "row-gap": "4rem", "min-height": "18rem", ...pad("1.75rem"), ...radius("token(radius-card)"), ...t(`card-${n}`) },
    lg: { "min-height": "24rem", ...pad("2.75rem") },
  },
  children: [
    mark(n),
    {
      tag: "div", key: `card-${n}-body`,
      style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1rem" } },
      children: [
        { tag: "h3", key: `card-${n}-title`, bind: `card${n}Title`, style: { base: { ...serifType({ "font-size": "1.625rem", "line-height": "1.1" }), ...t(`card-${n}-title`) }, lg: { "font-size": "2rem" } } },
        { tag: "p", key: `card-${n}-text`, bind: `card${n}Text`, style: { base: { ...bodyType({ "font-size": "0.9375rem", "line-height": "1.55", "max-width": "26rem" }), ...t(`card-${n}-text`) } } },
      ],
    },
  ],
});

const disc = (key, position) => ({
  tag: "div", key,
  style: { base: { position: "relative", overflow: "hidden", width: "50%", height: "100%", ...half("left") } },
  children: [{
    tag: "img", key: `${key}-image`, bind: "image",
    style: { base: { position: "absolute", top: "0", left: position === "a" ? "0%" : "-100%", width: "200%", height: "100%", "object-fit": "cover" } },
  }],
});

const CARD_COPY = [
  ["Understand the brief", "We start with how you live and where you are heading, not a checklist of bedrooms and square metres."],
  ["Shortlist with care", "A considered shortlist, chosen for architecture, location, and fit. Never the whole catalogue."],
  ["Weigh each option", "Every option measured against its market and its long-term value, not only first impressions."],
  ["Decide with clarity", "A clear view at the moment it matters most, so the decision feels considered rather than rushed."],
];

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-17",
  prefix: "editorial17",
  name: "Services / Shape cards",
  category: "editorial",
  description: "A serif heading, an intro, and a photograph cut into two half-discs, beside four cards that each carry a geometric mark built from half-discs.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Buying a home" },
    heading: { type: "text", default: "The right home starts with knowing what matters." },
    showIntro: { type: "boolean", default: true },
    intro: { type: "text", default: "We keep the process small: only what is relevant, what holds its value, and the perspective you need to choose well." },
    showImage: { type: "boolean", default: true },
    image: { type: "image", default: { src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1400&q=80", alt: "A white modern house beside a pool" } },
    ...Object.fromEntries(CARD_COPY.flatMap(([title, text], i) => [
      [`card${i + 1}Title`, { type: "text", default: title }],
      [`card${i + 1}Text`, { type: "text", default: text }],
    ])),
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark", "accent"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading", "intro", "discs"] },
    reveal: { preset: "fade-up", targets: CARD_KEYS.map((n) => `card-${n}`) },
  },

  tree: {
    role: "section",
    style: { base: t("section") },
    children: [
      shell({
        tag: "div", key: "component",
        style: {
          base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "3rem", "column-gap": "0rem", "align-items": "stretch" },
          lg: { "grid-template-columns": "1fr 1.4fr", "column-gap": "4rem" },
        },
        children: [
          {
            tag: "div", key: "aside",
            style: { base: { display: "flex", "flex-direction": "column", "justify-content": "space-between", "row-gap": "2.5rem" } },
            children: [
              {
                tag: "div", key: "intro-block",
                style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1.5rem" }, lg: { "row-gap": "2rem" } },
                children: [
                  eyebrow({ style: "dot", color: t("eyebrow-label"), glyphColor: { color: "token(accent)" } }),
                  heading({ size: ["2.5rem", "3.25rem", "4rem"], color: t("heading"), extra: { "line-height": "1.02", "letter-spacing": "-0.025em", "max-width": "32rem" } }),
                  { tag: "p", key: "intro", bind: "intro", if: "showIntro", style: { base: { ...bodyType({ "font-size": "1rem", "max-width": "29rem" }), ...t("intro") }, lg: { "margin-top": "2rem" } } },
                ],
              },
              {
                tag: "div", key: "discs", if: "showImage",
                style: { base: { display: "flex", width: "16rem", height: "16rem" }, lg: { width: "20rem", height: "20rem" } },
                children: [disc("disc-a", "a"), disc("disc-b", "b")],
              },
            ],
          },
          {
            tag: "div", key: "cards",
            style: {
              base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "1.25rem", "column-gap": "1.25rem" },
              md: { "grid-template-columns": "repeat(2, minmax(0, 1fr))" },
            },
            children: CARD_KEYS.map(card),
          },
        ],
      }),
    ],
  },
};
