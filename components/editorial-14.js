// Projects: an offset header, then a mosaic of two stacked project photographs beside one tall
// featured project with its title and summary set over the image. Each tile carries a pill link.
import { radius, themeBase, themeVariant } from "./_lib/themes.js";
import { shell } from "./_lib/blocks.js";
import { bodyType, displayType, eyebrow, fill, heading, pill, serifType, shade } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "bg", color: "fg" },
  "eyebrow-label": { color: "fg" },
  heading: { color: "fg" },
  description: { color: "muted" },
};
const t = (key) => themeBase("light", THEME[key]);
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1600&q=80`, alt });

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-14",
  prefix: "editorial14",
  name: "Projects / Feature mosaic",
  category: "editorial",
  description: "An offset header, then two stacked project photographs beside one tall featured project with its title and summary over the image.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Projects" },
    heading: { type: "text", default: "Infrastructure built for the long run." },
    showDescription: { type: "boolean", default: true },
    description: { type: "text", default: "Selected work from a portfolio of renewable projects across northern Europe." },
    projects: {
      type: "list",
      description: "The two smaller tiles, top to bottom.",
      fields: { title: "text", href: "link", image: "image" },
      default: [
        { title: "Hydro grid network", href: "#", image: photo("1473341304170-971dccb5ac1e", "Transmission towers against an orange sunset") },
        { title: "Coastal wind array", href: "#", image: photo("1466611653911-95081537e5b7", "Wind turbines in a field at sunset") },
      ],
    },
    featureImage: { type: "image", default: photo("1509391366360-2e959784a276", "Rows of solar panels under a cloudy sky") },
    featureTitle: { type: "text", default: "Northern Solar Field, Phase III" },
    showFeatureSummary: { type: "boolean", default: true },
    featureSummary: { type: "text", default: "A 280 MW photovoltaic complex across 1,400 hectares of open farmland." },
    featureHref: { type: "link", default: "#" },
    featureLink: { type: "text", default: "View the project" },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark"], map: THEME }),
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading", "description"] },
    reveal: { preset: "fade-up", targets: ["tile", "feature"] },
  },

  tree: {
    role: "section",
    style: { base: t("section") },
    children: [
      shell({
        tag: "div", key: "component",
        style: { base: { display: "flex", "flex-direction": "column", "row-gap": "3rem" }, lg: { "row-gap": "4rem" } },
        children: [
          {
            tag: "div", key: "header",
            style: {
              base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "1.5rem", "column-gap": "0rem" },
              lg: { "grid-template-columns": "1fr 1.6fr", "column-gap": "3rem" },
            },
            children: [
              eyebrow({ style: "glyph", color: t("eyebrow-label"), extra: { "align-self": "start", "padding-top": "0.5rem" } }),
              {
                tag: "div", key: "title",
                style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1.5rem" } },
                children: [
                  heading({ type: displayType, size: ["2.25rem", "3rem", "3.5rem"], color: t("heading"), extra: { "max-width": "34rem" } }),
                  { tag: "p", key: "description", bind: "description", if: "showDescription", style: { base: { ...bodyType({ "font-size": "1.0625rem", "max-width": "25rem" }), ...t("description") } } },
                ],
              },
            ],
          },
          {
            tag: "div", key: "mosaic",
            style: {
              base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "1.25rem", "column-gap": "1.25rem" },
              lg: { "grid-template-columns": "1fr 1.7fr" },
            },
            children: [
              {
                tag: "div", key: "tiles", repeat: "projects",
                style: { base: { display: "flex", "flex-direction": "column", "row-gap": "1.25rem" } },
                children: [{
                  tag: "div", key: "tile",
                  style: {
                    base: { position: "relative", overflow: "hidden", display: "flex", "align-items": "flex-end", "min-height": "17rem", "padding-left": "1.25rem", "padding-bottom": "1.25rem", ...radius("token(radius-card)") },
                    lg: { "min-height": "20rem", "padding-left": "1.5rem", "padding-bottom": "1.5rem" },
                  },
                  children: [
                    fill("tile-image", "item.image"),
                    { tag: "div", key: "tile-foot", style: { base: { position: "relative" } }, children: [pill({ key: "tile-link", bind: "item.title", href: "item.href" })] },
                  ],
                }],
              },
              {
                tag: "div", key: "feature",
                style: {
                  base: {
                    position: "relative", overflow: "hidden", display: "flex", "flex-direction": "column", "justify-content": "space-between",
                    "row-gap": "2rem", "min-height": "30rem", "padding-top": "1.75rem", "padding-right": "1.75rem", "padding-bottom": "1.75rem", "padding-left": "1.75rem",
                    ...radius("token(radius-card)"),
                  },
                  lg: { "min-height": "41.25rem", "padding-top": "2.5rem", "padding-right": "2.5rem", "padding-bottom": "2.5rem", "padding-left": "2.75rem" },
                },
                children: [
                  fill("feature-image", "featureImage"),
                  shade("feature-shade", "to bottom", "token(shade-strong), token(shade-clear) 45%"),
                  {
                    tag: "div", key: "feature-head",
                    style: {
                      base: { position: "relative", display: "flex", "flex-direction": "column", "justify-content": "flex-start", "row-gap": "1rem", "column-gap": "2rem" },
                      md: { "flex-direction": "row", "justify-content": "space-between" },
                    },
                    children: [
                      { tag: "h3", key: "feature-title", bind: "featureTitle", style: { base: { ...serifType({ "font-size": "1.875rem", "line-height": "1.15", "max-width": "18rem" }), color: "token(text-inverse)" }, lg: { "font-size": "2.25rem" } } },
                      { tag: "p", key: "feature-summary", bind: "featureSummary", if: "showFeatureSummary", style: { base: { ...bodyType({ "font-size": "0.9375rem", "line-height": "1.55", "max-width": "21rem" }), color: "token(text-inverse)" } } },
                    ],
                  },
                  {
                    tag: "div", key: "feature-foot",
                    style: { base: { position: "relative", display: "flex", "justify-content": "flex-end" } },
                    children: [pill({ key: "feature-link", bind: "featureLink", href: "featureHref" })],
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
