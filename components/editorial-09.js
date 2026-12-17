// Grid of small cards with minimal content.
import { mono, radius, themeBase, themeVariant } from "./_lib/themes.js";
import { HEADER_THEME, header, headerProps, shell } from "./_lib/blocks.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  ...HEADER_THEME,
};
const t = (key) => themeBase("light", THEME[key]);

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-09",
  prefix: "editorial9",
  name: "Grid / Minimal cards",
  category: "editorial",
  description: "A grid of small cards with minimal content, like index cards or reference notes.",

  props: {
    ...headerProps({
      eyebrow: "Reference",
      heading: "Things we return to",
      description: "Books, essays, and practices that shape the work.",
    }),
    cards: {
      type: "list",
      fields: { label: "text", title: "text", text: "text" },
      default: [
        { label: "Book", title: "The Elements of Typographic Style", text: "Robert Bringhurst. The foundation of how we think about type." },
        { label: "Essay", title: "The Vignelli Canon", text: "Massimo Vignelli. A concise guide to design discipline." },
        { label: "Book", title: "Design as Art", text: "Bruno Munari. Why design matters beyond function." },
        { label: "Practice", title: "Daily review", text: "Look at the work. Remove what doesn't serve. Repeat." },
        { label: "Book", title: "The Visual Display of Quantitative Information", text: "Edward Tufte. Clarity in data visualization." },
        { label: "Essay", title: "Form, Space, and Order", text: "Francis D.K. Ching. The grammar of visual structure." },
      ],
    },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark", "accent"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading", "description"] },
    reveal: { preset: "fade-up", stagger: 0.08, targets: ["card"] },
  },

  tree: {
    role: "section",
    style: { base: t("section") },
    children: [
      shell({
        tag: "div", key: "component",
        style: { base: { display: "flex", "flex-direction": "column", "row-gap": "3rem" } },
        children: [
          header({ t, layout: "stack" }),
          {
            tag: "div", key: "grid",
            style: {
              base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "1.5rem", "column-gap": "1.5rem" },
              md: { "grid-template-columns": "repeat(2, minmax(0, 1fr))" },
              lg: { "grid-template-columns": "repeat(3, minmax(0, 1fr))" },
            },
            children: [{
              tag: "div", key: "card", repeat: "cards",
              style: { base: { display: "flex", "flex-direction": "column", "row-gap": "0.75rem", "padding-top": "1.5rem", "padding-right": "1.5rem", "padding-bottom": "1.5rem", "padding-left": "1.5rem", "background-color": "token(surface)", "border-top-left-radius": "token(radius)", "border-top-right-radius": "token(radius)", "border-bottom-left-radius": "token(radius)", "border-bottom-right-radius": "token(radius)" } },
              children: [{
                tag: "div", key: "template",
                style: { base: { display: "contents" } },
                children: [
                  {
                    tag: "div", key: "label", bind: "item.label",
                    style: { base: { ...mono(), "font-size": "0.75rem", "text-transform": "uppercase", "letter-spacing": "0.1em", color: "token(accent)" } },
                  },
                  {
                    tag: "h3", key: "title", bind: "item.title",
                    style: { base: { "margin-top": "0", "margin-bottom": "0", "font-family": "token(font-display)", "font-size": "1.125rem", "line-height": "1.3", "font-weight": "600", "letter-spacing": "-0.02em" } },
                  },
                  { tag: "p", key: "text", bind: "item.text", style: { base: { "margin-top": "0", "margin-bottom": "0", "font-size": "0.9375rem", "line-height": "1.5", color: "token(ink-muted)" }, md: { color: "token(surface-muted)" }, lg: { color: "token(surface-muted)" } } },
                ],
              }],
            }],
          },
        ],
      }),
    ],
  },
};
