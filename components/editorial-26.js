// Process: a three-column architectural grid with hairline rules, an accordion of numbered stages
// in the first column, an editorial overview with an underlined link in the second, and a portrait photo in the third.
import { themeBase, themeVariant } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, capsType, columnRule, eyebrow, heading } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  eyebrow: { color: "fg" },
  heading: { color: "fg" },
  "header-rule": { "background-color": "line" },
  "rule-1": { "background-color": "line" },
  "rule-2": { "background-color": "line" },
  "rule-3": { "background-color": "line" },
  "rule-4": { "background-color": "line" },
  steps: { "border-bottom-color": "line" },
  step: { "border-top-color": "line" },
  "step-index": { color: "muted" },
  "step-title": { color: "fg" },
  "step-text": { color: "muted" },
  "note-one": { color: "muted" },
  "note-two": { color: "muted" },
  "note-three": { color: "muted" },
  link: { color: "fg", "border-bottom-color": "fg" },
};
const t = (key) => themeBase("light", THEME[key]);

const note = (key, bind) => ({
  tag: "p", key, bind,
  style: { base: { ...bodyType({ "font-size": "0.9375rem", "line-height": "1.6", "max-width": "22rem" }), ...t(key) } },
});

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-26",
  prefix: "editorial26",
  name: "Process / Ruled accordion",
  category: "editorial",
  description: "A three-column architectural grid with a slashed eyebrow and capitals heading over a ruled step accordion, an editorial note column, and a tall courtyard photograph.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Process" },
    heading: { type: "text", default: "Four quiet steps, from first conversation to final light." },
    showRules: { type: "boolean", default: true, description: "Draw the full-height column rules." },
    steps: {
      type: "list",
      fields: { title: "text", text: "text" },
      default: [
        { title: "Listen", text: "We begin with how you live, not with a style. A site visit, long conversations and a quiet brief of habits, light and routines." },
        { title: "Distill", text: "Everything heard is reduced to materials, proportion, and circulation before a single elevation is drawn." },
        { title: "Compose", text: "Room sequences, bespoke joinery, and natural daylight are tested at full scale until the floor plan settles." },
        { title: "Craft", text: "Closely supervised fabrication and site finishing with makers who work at furniture-grade tolerances." },
      ],
    },
    noteOne: { type: "text", default: "We listen first, then distill what we hear into a clear brief of materials, proportion and light." },
    noteTwo: { type: "text", default: "Each step is shared with you before the next begins." },
    noteThree: { type: "text", default: "The finished room feels calm, considered and yours." },
    showLink: { type: "boolean", default: true },
    linkLabel: { type: "text", default: "Start a Project  ↗" },
    linkHref: { type: "link", default: "#" },
    showImage: { type: "boolean", default: true },
    image: {
      type: "image",
      default: { src: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1400&q=80", alt: "Timber sliding doors opening onto a quiet Japanese garden" },
    },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark", "accent"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading", "notes"] },
  },

  tree: {
    role: "section",
    style: { base: { ...t("section"), position: "relative", overflow: "hidden" } },
    children: [
      shell({
        tag: "div", key: "component",
        style: { base: { position: "relative", display: "flex", "flex-direction": "column", "row-gap": "2.5rem" }, lg: { "row-gap": "3.5rem" } },
        children: [
          {
            tag: "div", key: "rules", if: "showRules", decorative: true,
            style: { base: { position: "absolute", top: "7.5rem", right: "0", bottom: "-12rem", left: "0", "pointer-events": "none" } },
            children: ["0%", "33.333%", "66.666%", "100%"].map((left, i) => {
              const rule = columnRule(`rule-${i + 1}`, left, "token(line)");
              return { ...rule, style: { ...rule.style, base: { ...rule.style.base, ...t(`rule-${i + 1}`) } } };
            }),
          },
          {
            tag: "div", key: "top",
            style: {
              base: { position: "relative", display: "grid", "grid-template-columns": "1fr", "row-gap": "1.25rem", "column-gap": "0rem", "padding-bottom": "2rem" },
              lg: { "grid-template-columns": "repeat(3, minmax(0, 1fr))", "padding-bottom": "2.75rem" },
            },
            children: [
              eyebrow({ style: "slash", color: t("eyebrow"), extra: { "align-self": "start", "padding-top": "0.5rem" } }),
              {
                tag: "div", key: "heading-cell",
                style: {
                  base: { "grid-column-start": "auto", "grid-column-end": "auto" },
                  lg: { "grid-column-start": "2", "grid-column-end": "4" },
                },
                children: [heading({ type: capsType, size: ["1.75rem", "2.25rem", "2.75rem"], color: t("heading"), extra: { "max-width": "44rem" } })],
              },
              {
                tag: "div", key: "header-rule", decorative: true,
                style: { base: { position: "absolute", bottom: "0", left: "-50vw", right: "-50vw", height: "1px", ...t("header-rule") } },
              },
            ],
          },
          {
            tag: "div", key: "body",
            style: {
              base: { position: "relative", display: "grid", "grid-template-columns": "1fr", "row-gap": "3rem", "column-gap": "0rem", "align-items": "center" },
              lg: { "grid-template-columns": "repeat(3, minmax(0, 1fr))" },
            },
            children: [
              {
                tag: "div", key: "steps", repeat: "steps", attrs: { "data-blok-accordion": "" },
                style: {
                  base: { display: "flex", "flex-direction": "column", "border-bottom-width": "1px", "border-bottom-style": "solid", ...t("steps") },
                },
                children: [{
                  tag: "div", key: "step", attrs: { "data-blok-acc-item": "" },
                  style: { base: { "border-top-width": "1px", "border-top-style": "solid", ...t("step") } },
                  children: [
                    {
                      tag: "div", key: "step-trigger", attrs: { "data-blok-acc-trigger": "" },
                      style: {
                        base: { display: "flex", "align-items": "baseline", "column-gap": "1.75rem", cursor: "pointer", "padding-top": "1.125rem", "padding-bottom": "1.125rem", "padding-left": "0.25rem", "padding-right": "0.5rem" },
                        lg: { "padding-left": "1.25rem", "padding-right": "1.25rem" },
                      },
                      children: [
                        { tag: "div", key: "step-index", bind: "@index", style: { base: { "font-family": "token(font-mono)", "font-size": "0.75rem", "line-height": "1", "flex-shrink": "0", ...t("step-index") } } },
                        { tag: "h3", key: "step-title", bind: "item.title", style: { base: { ...capsType({ "font-size": "1.25rem", "line-height": "1.15" }), ...t("step-title") } } },
                      ],
                    },
                    {
                      tag: "div", key: "step-panel", attrs: { "data-blok-acc-panel": "" },
                      style: {
                        base: { "padding-left": "2.875rem", "padding-right": "0.75rem", "padding-bottom": "1.25rem" },
                        lg: { "padding-left": "4rem", "padding-right": "1.5rem" },
                      },
                      children: [{ tag: "p", key: "step-text", bind: "item.text", style: { base: { ...bodyType({ "font-size": "0.875rem", "line-height": "1.55" }), ...t("step-text") } } }],
                    },
                  ],
                }],
              },
              {
                tag: "div", key: "notes",
                style: {
                  base: { display: "flex", "flex-direction": "column", "align-items": "flex-start", "row-gap": "1.125rem", "padding-left": "0rem", "padding-right": "0rem" },
                  lg: { "padding-left": "2.5rem", "padding-right": "2.5rem" },
                },
                children: [
                  note("note-one", "noteOne"),
                  note("note-two", "noteTwo"),
                  note("note-three", "noteThree"),
                  {
                    tag: "a", key: "link", bind: "linkLabel", href: "linkHref", if: "showLink",
                    style: { base: { "margin-top": "1.5rem", "font-size": "0.875rem", "line-height": "1.2", "text-decoration": "none", "padding-bottom": "0.35rem", "border-bottom-width": "1px", "border-bottom-style": "solid", "white-space": "pre", ...t("link") } },
                  },
                ],
              },
              {
                tag: "div", key: "media", if: "showImage",
                style: { base: { "padding-left": "0rem" }, lg: { "padding-left": "1.25rem" } },
                children: [{
                  tag: "img", key: "image", bind: "image", attrs: { "data-blok-reveal": "clip" },
                  style: { base: { display: "block", width: "100%", "aspect-ratio": "4 / 5", "object-fit": "cover" } },
                }],
              },
            ],
          },
        ],
      }),
    ],
  },
};
