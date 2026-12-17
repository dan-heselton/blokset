// Dual-column text with asymmetric layout.
import { themeBase, themeVariant } from "./_lib/themes.js";
import { HEADER_THEME, header, headerProps, shell } from "./_lib/blocks.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  ...HEADER_THEME,
  primary: { color: "fg" },
  secondary: { color: "muted" },
  footnote: { color: "muted" },
};
const t = (key) => themeBase("light", THEME[key]);

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-06",
  prefix: "editorial6",
  name: "Essay / Two-column",
  category: "editorial",
  description: "Dual-column text with asymmetric layout, like a magazine feature.",

  props: {
    ...headerProps({
      eyebrow: "Studio philosophy",
      heading: "The work we keep",
      description: "Why we say no more than we say yes.",
    }),
    showPrimary: { type: "boolean", default: true },
    primary: { type: "text", default: "We work with brands that have something to say. The ones that care about craft, about longevity, about building something that lasts beyond the next quarter. This isn't about size or budget—it's about intent. When the client understands that good work takes time, we can make something exceptional." },
    showSecondary: { type: "boolean", default: true },
    secondary: { type: "text", default: "The process is predictable: discovery, structure, design, build. What changes is the depth we go at each stage. Some projects need months of research. Others need rapid iteration. The shape adapts to the problem, but the discipline stays the same." },
    showFootnote: { type: "boolean", default: true },
    footnote: { type: "text", default: "This approach has kept our studio small and our work focused for twelve years." },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark", "accent"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading", "description"] },
    reveal: { preset: "fade-up", stagger: 0.1, targets: ["primary", "secondary", "footnote"] },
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
              base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "2.5rem", "column-gap": "3rem" },
              lg: { "grid-template-columns": "1fr 1.3fr", "row-gap": "0rem" },
            },
            children: [
              {
                tag: "div", key: "primary", if: "showPrimary",
                style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1rem" } },
                children: [
                  { tag: "p", key: "primary-text", bind: "primary", style: { base: { "margin-top": "0", "margin-bottom": "0", "font-size": "1.25rem", "line-height": "1.6", "font-weight": "500", ...t("primary") } } },
                ],
              },
              {
                tag: "div", key: "secondary", if: "showSecondary",
                style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1rem" } },
                children: [
                  { tag: "p", key: "secondary-text", bind: "secondary", style: { base: { "margin-top": "0", "margin-bottom": "0", "font-size": "1rem", "line-height": "1.7", ...t("secondary") } } },
                ],
              },
            ],
          },
          {
            tag: "div", key: "footnote", if: "showFootnote",
            style: { base: { "padding-top": "1.5rem", "border-top-width": "1px", "border-top-style": "solid", "border-top-color": "token(line)" } },
            children: [
              { tag: "p", key: "footnote-text", bind: "footnote", style: { base: { "margin-top": "0", "margin-bottom": "0", "font-size": "0.9375rem", "line-height": "1.5", ...t("footnote") } } },
            ],
          },
        ],
      }),
    ],
  },
};
