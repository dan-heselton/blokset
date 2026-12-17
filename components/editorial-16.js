// Contact: a centred two-tone sentence and button, over a full-bleed strip of five photographs
// whose tops step up and down like a skyline.
import { themeBase, themeVariant } from "./_lib/themes.js";
import { displayType, eyebrow } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "muted" },
  heading: { color: "fg" },
  "heading-muted": { color: "muted" },
};
const t = (key) => themeBase("light", THEME[key]);
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1200&q=80`, alt });

// Five frames: [prop, width at lg, height at lg, shows on mobile]
const FRAMES = [
  ["imageOne", "11%", "39rem", false],
  ["imageTwo", "25%", "26rem", true],
  ["imageThree", "28.5%", "34rem", true],
  ["imageFour", "25%", "27rem", true],
  ["imageFive", "11%", "39rem", false],
];

const frame = ([prop, width, height, mobile], index) => ({
  tag: "img", key: `frame-${index + 1}`, bind: prop,
  style: {
    base: { display: mobile ? "block" : "none", width: mobile ? "33.333%" : "0%", height: `calc(${height} * 0.42)`, "object-fit": "cover", "flex-shrink": "0" },
    md: { display: "block", width, height: `calc(${height} * 0.62)` },
    lg: { height },
  },
});

const textSize = { base: { "font-size": "1.75rem" }, md: { "font-size": "2.25rem" }, lg: { "font-size": "2.75rem" } };
const line = (key, bind) => ({
  tag: key === "heading" ? "h2" : "p", key, bind,
  style: {
    base: { ...displayType({ "line-height": "1.2", "letter-spacing": "-0.025em" }), display: "inline", "margin-left": key === "heading" ? "0em" : "0.25em", ...textSize.base, ...t(key) },
    md: textSize.md, lg: textSize.lg,
  },
});

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-16",
  prefix: "editorial16",
  name: "Contact / Stepped strip",
  category: "editorial",
  description: "A centred two-tone sentence and button over a full-bleed strip of five photographs whose tops step up and down.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Contact us" },
    heading: { type: "text", default: "Start a project with Halden and get a personal approach" },
    headingMuted: { type: "text", default: "to interiors and handmade furniture.", description: "Second half of the sentence, set in the muted color." },
    showButtons: { type: "boolean", default: true },
    buttons: { type: "buttons", max: 2, default: [{ title: "Book a consultation", href: "#", variant: "dark" }] },
    showStrip: { type: "boolean", default: true },
    imageOne: { type: "image", default: photo("1600489000022-c2086d79f9d4", "A kitchen with dark lower cabinets and open shelves") },
    imageTwo: { type: "image", default: photo("1484154218962-a197022b5858", "A white kitchen with black bar stools") },
    imageThree: { type: "image", default: photo("1615529182904-14819c35db37", "A living room with woven pendant lamps and a grey sofa") },
    imageFour: { type: "image", default: photo("1556912172-45b7abe8b7e1", "A kitchen island with timber stools") },
    imageFive: { type: "image", default: photo("1565538810643-b5bdb714032a", "A marble counter with herbs beside a brass tap") },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "headline", "actions"] },
    reveal: { preset: "fade-up", targets: ["frame-1", "frame-2", "frame-3", "frame-4", "frame-5"] },
  },

  tree: {
    role: "section",
    style: { base: { ...t("section"), overflow: "hidden" } },
    children: [
      {
        role: "section-padding", size: "large",
        children: [{
          role: "gutter",
          children: [{
            role: "container", size: "large",
            children: [{
              tag: "div", key: "component",
              style: { base: { display: "flex", "flex-direction": "column", "align-items": "center", "row-gap": "1.75rem", "text-align": "center" } },
              children: [
                eyebrow({ style: "mono", color: t("eyebrow") }),
                {
                  tag: "div", key: "headline",
                  style: { base: { "max-width": "46rem" } },
                  children: [line("heading", "heading"), line("heading-muted", "headingMuted")],
                },
                { tag: "div", key: "actions", repeat: "buttons", if: "showButtons", style: { base: { display: "flex", "flex-wrap": "wrap", "justify-content": "center", "column-gap": "0.75rem", "row-gap": "0.75rem", "margin-top": "1rem" } } },
              ],
            }],
          }],
        }],
      },
      {
        tag: "div", key: "strip", if: "showStrip",
        style: { base: { display: "flex", "align-items": "flex-end", "justify-content": "center", width: "100%" } },
        children: FRAMES.map(frame),
      },
    ],
  },
};
