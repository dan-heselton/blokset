// Approach: four numbered principle cards around a centre photograph drawn over with a circle,
// a vertical rule, square markers, and two italic labels.
import { pad, radius, themeBase, themeVariant } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, eyebrow, fill, hairline, heading, marker, ring, serifType } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "muted" },
  heading: { color: "fg" },
  note: { color: "muted" },
  ...Object.fromEntries(["left", "right"].flatMap((side) => [
    [`${side}-card`, { "background-color": "panel" }],
    [`${side}-number`, { color: "fg" }],
    [`${side}-title`, { color: "fg" }],
    [`${side}-text`, { color: "muted" }],
  ])),
};
const t = (key) => themeBase("light", THEME[key]);
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1400&q=80`, alt });

const card = (column) => ({
  tag: "div", key: `${column}-card`,
  style: {
    base: {
      display: "flex", "flex-direction": "column", "justify-content": "space-between", "row-gap": "2.5rem",
      "min-height": "15rem", ...pad("1.75rem"), ...radius("token(radius-card)"), ...t(`${column}-card`),
    },
    lg: { "min-height": "19rem", ...pad("2.5rem") },
  },
  children: [
    { tag: "div", key: `${column}-number`, bind: "item.number", style: { base: { ...serifType({ "font-size": "1.625rem", "line-height": "1" }), ...t(`${column}-number`) } } },
    {
      tag: "div", key: `${column}-body`,
      style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1rem" } },
      children: [
        { tag: "h3", key: `${column}-title`, bind: "item.title", style: { base: { ...serifType({ "font-size": "1.625rem", "line-height": "1.15" }), ...t(`${column}-title`) }, lg: { "font-size": "1.875rem" } } },
        { tag: "p", key: `${column}-text`, bind: "item.text", style: { base: { ...bodyType({ "font-size": "0.9375rem", "line-height": "1.55", "max-width": "30rem" }), ...t(`${column}-text`) } } },
      ],
    },
  ],
});

const column = (name, prop) => ({
  tag: "div", key: `${name}-column`, repeat: prop,
  style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1.25rem" } },
  children: [card(name)],
});

const label = (key, bind, place) => ({
  tag: "div", key: `${key}-row`, if: "showLabels",
  style: { base: { position: "absolute", top: "50%", ...place, display: "flex", "align-items": "center", "column-gap": "0.5rem", transform: "translateY(-50%)" } },
  children: [
    { tag: "div", key, bind, style: { base: { ...serifType({ "font-style": "italic", "font-size": "1.375rem", "line-height": "1" }), color: "token(text-inverse)" }, lg: { "font-size": "1.625rem" } } },
    { tag: "div", key: `${key}-glyph`, text: "✳", decorative: true, style: { base: { "font-size": "1.25rem", "line-height": "1", color: "token(accent)" } } },
  ],
});

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-11",
  prefix: "editorial11",
  name: "Approach / Framed centrepiece",
  category: "editorial",
  description: "Four numbered principle cards around a centre photograph drawn over with a circle, a vertical rule, square markers, and two italic labels.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Approach" },
    heading: { type: "text", default: "Every project starts with structure." },
    showNote: { type: "boolean", default: true },
    note: { type: "text", default: "Before anything is added, we decide how the space works: how it flows, how it holds people, and how it feels." },
    image: { type: "image", default: photo("1545569341-9eb8b30979d9", "A pagoda above a city at dusk under a pink sky") },
    showLineArt: { type: "boolean", default: true, description: "Draw the circle, rule, and markers over the photograph." },
    showLabels: { type: "boolean", default: true },
    labelStart: { type: "text", default: "Gathered" },
    labelEnd: { type: "text", default: "Settled" },
    leftCards: {
      type: "list",
      description: "Cards in the left column, top to bottom.",
      fields: { number: "text", title: "text", text: "text" },
      default: [
        { number: "01", title: "Structure first", text: "We start with the underlying plan: how the space is divided, how people move through it, and where they stop." },
        { number: "03", title: "Spatial clarity", text: "Layouts that feel open and balanced. Proportion and flow guide how guests gather and talk." },
      ],
    },
    rightCards: {
      type: "list",
      description: "Cards in the right column, top to bottom.",
      fields: { number: "text", title: "text", text: "text" },
      default: [
        { number: "02", title: "Material restraint", text: "Fewer, better things. Each element is chosen for quality and fit, so nothing in the room is there for its own sake." },
        { number: "04", title: "Composed atmosphere", text: "Light, texture, and rhythm in quiet layers, so the room feels calm and whole rather than staged." },
      ],
    },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading", "note", "figure"] },
    reveal: { preset: "fade-up", targets: ["left-card", "right-card"] },
  },

  tree: {
    role: "section",
    style: { base: t("section") },
    children: [
      shell({
        tag: "div", key: "component",
        style: { base: { display: "flex", "flex-direction": "column", "row-gap": "3rem" }, lg: { "row-gap": "3.5rem" } },
        children: [
          {
            tag: "div", key: "header",
            style: {
              base: { display: "flex", "flex-direction": "column", "justify-content": "flex-start", "align-items": "flex-start", "row-gap": "1.5rem", "column-gap": "0rem" },
              lg: { "flex-direction": "row", "justify-content": "space-between", "align-items": "flex-end", "column-gap": "4rem" },
            },
            children: [
              {
                tag: "div", key: "title",
                style: { base: { display: "flex", "flex-direction": "column", "row-gap": "0.75rem", "max-width": "36rem" } },
                children: [
                  eyebrow({ style: "italic", color: t("eyebrow") }),
                  heading({ size: ["2.5rem", "3.25rem", "4rem"], color: t("heading"), extra: { "line-height": "1.05", "letter-spacing": "-0.02em" } }),
                ],
              },
              { tag: "p", key: "note", bind: "note", if: "showNote", style: { base: { ...bodyType({ "font-size": "0.9375rem", "line-height": "1.5", "max-width": "19rem" }), ...t("note") } } },
            ],
          },
          {
            tag: "div", key: "grid",
            style: {
              base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "1.25rem", "column-gap": "1.25rem" },
              lg: { "grid-template-columns": "repeat(3, minmax(0, 1fr))" },
            },
            children: [
              column("left", "leftCards"),
              {
                tag: "div", key: "figure",
                style: {
                  base: { position: "relative", overflow: "hidden", "min-height": "26rem", ...radius("token(radius-card)") },
                  lg: { "min-height": "0rem" },
                },
                children: [
                  fill("image", "image"),
                  {
                    tag: "div", key: "line-art", if: "showLineArt", decorative: true,
                    style: { base: { position: "absolute", top: "0", right: "0", bottom: "0", left: "0" } },
                    children: [
                      ring("circle", { top: "0%", left: "-12%", width: "124%", "aspect-ratio": "1 / 1" }),
                      hairline("axis", { top: "8%", bottom: "8%", left: "50%" }),
                      marker("marker-1", { top: "16%", left: "8%" }),
                      marker("marker-2", { top: "16%", left: "50%" }),
                      marker("marker-3", { top: "16%", left: "92%" }),
                      marker("marker-4", { top: "84%", left: "8%" }),
                      marker("marker-5", { top: "84%", left: "50%" }),
                      marker("marker-6", { top: "84%", left: "92%" }),
                    ],
                  },
                  label("label-start", "labelStart", { left: "14%" }),
                  label("label-end", "labelEnd", { left: "56%" }),
                ],
              },
              column("right", "rightCards"),
            ],
          },
        ],
      }),
    ],
  },
};
