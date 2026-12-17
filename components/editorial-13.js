// Capabilities: a full-bleed photograph with a heading, intro and button on the left, and a light
// panel on the right holding a featured link, a cloud of service tags, and three facts.
import { border, inset0, pad, radius, themeBase, themeVariant } from "./_lib/themes.js";
import { bodyType, displayType, eyebrow, heading, pill, serifType, shade } from "./_lib/editorial.js";

const THEME = {
  panel: { "background-color": "bg" },
  "panel-title": { color: "fg" },
  "panel-count": { color: "fg" },
  "rule-top": { "border-top-color": "line" },
  "rule-bottom": { "border-top-color": "line" },
  tag: { color: "fg", "border-top-color": "line", "border-right-color": "line", "border-bottom-color": "line", "border-left-color": "line" },
  "fact-label": { color: "muted" },
  "fact-value": { color: "fg" },
};
const t = (key) => themeBase("light", THEME[key]);

const dashed = (key) => ({
  tag: "div", key, decorative: true,
  style: { base: { width: "100%", height: "0px", "border-top-width": "1px", "border-top-style": "dashed", ...t(key) } },
});

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-13",
  prefix: "editorial13",
  name: "Capabilities / Tag panel",
  category: "editorial",
  description: "A full-bleed photograph with a heading and button on the left, and a light panel of service tags and three facts on the right.",

  props: {
    image: {
      type: "image", priority: true,
      default: { src: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=2000&q=80", alt: "Rows of solar panels under a cloudy sky" },
    },
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "What we do" },
    heading: { type: "text", default: "Capabilities, start to finish." },
    showDescription: { type: "boolean", default: true },
    description: { type: "text", default: "From a single rooftop array to a regional grid connection, the same team covers the whole chain." },
    showButtons: { type: "boolean", default: true },
    buttons: { type: "buttons", max: 2, default: [{ title: "Discuss a project", href: "#", variant: "primary" }] },
    panelTitle: { type: "text", default: "Core services" },
    showCount: { type: "boolean", default: true },
    count: { type: "text", default: "14 disciplines" },
    showFeatured: { type: "boolean", default: true, description: "Show the highlighted link before the tags." },
    featured: { type: "text", default: "Solar systems" },
    featuredHref: { type: "link", default: "#" },
    tags: {
      type: "list",
      fields: { label: "text" },
      default: [
        { label: "Offshore wind" }, { label: "Energy storage" }, { label: "Grid integration" }, { label: "Micro-hydro" },
        { label: "EPC contracts" }, { label: "Battery design" }, { label: "Smart metering" }, { label: "Transmission" },
        { label: "Carbon audits" }, { label: "Operations" }, { label: "Feasibility" }, { label: "Substations" }, { label: "Advisory" },
      ],
    },
    showFacts: { type: "boolean", default: true },
    facts: {
      type: "list",
      fields: { label: "text", value: "text" },
      default: [
        { label: "Delivery", value: "6 to 36 months" },
        { label: "Typical scale", value: "5 MW to 500 MW" },
        { label: "Coverage", value: "Nordics and EU" },
      ],
    },
  },

  variants: {
    theme: themeVariant({ default: "light", options: ["light", "dark"], map: THEME, label: "Panel theme" }),
    overlay: {
      label: "Overlay",
      default: "medium",
      options: {
        subtle: { label: "Subtle", styles: { shade: { base: { "background-image": "linear-gradient(to right, token(shade-mid), token(shade-clear))" } } } },
        medium: null,
        strong: { label: "Strong", styles: { shade: { base: { "background-image": "linear-gradient(to right, token(shade-strong), token(shade-strong) 45%, token(shade-mid))" } } } },
      },
    },
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading", "description", "actions", "panel"] },
    scroll: { preset: "parallax", targets: ["media"], strength: 0.12 },
  },

  tree: {
    role: "section",
    style: { base: { position: "relative", isolation: "isolate", overflow: "hidden", "background-color": "token(ink)" } },
    children: [
      {
        tag: "div", key: "media",
        style: { base: { position: "absolute", top: "-8%", right: "0", bottom: "-8%", left: "0", "z-index": "-1" } },
        children: [
          { tag: "img", key: "image", bind: "image", style: { base: { ...inset0, width: "100%", height: "100%", "object-fit": "cover" } } },
          shade("shade", "to right", "token(shade-strong), token(shade-mid) 55%, token(shade-clear)"),
        ],
      },
      {
        role: "gutter",
        children: [{
          role: "container", size: "large",
          children: [{
            role: "section-padding", size: "large",
            children: [{
              tag: "div", key: "component",
              style: {
                base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "3rem", "column-gap": "0rem", "align-items": "center", "min-height": "0rem" },
                lg: { "grid-template-columns": "1fr 1.15fr", "column-gap": "4rem", "row-gap": "0rem", "min-height": "36rem" },
              },
              children: [
                {
                  tag: "div", key: "copy",
                  style: { base: { display: "flex", "flex-direction": "column", "align-items": "flex-start", "row-gap": "1.5rem", "max-width": "30rem" } },
                  children: [
                    eyebrow({ style: "glyph", color: { color: "token(text-inverse)" } }),
                    heading({ type: displayType, size: ["2.75rem", "3.75rem", "4.75rem"], color: { color: "token(text-inverse)" }, extra: { "line-height": "1" } }),
                    { tag: "p", key: "description", bind: "description", if: "showDescription", style: { base: { ...bodyType({ "font-size": "1.0625rem", "max-width": "26rem" }), color: "token(text-inverse)", opacity: "0.88" } } },
                    { tag: "div", key: "actions", repeat: "buttons", if: "showButtons", style: { base: { display: "flex", "flex-wrap": "wrap", "column-gap": "0.75rem", "row-gap": "0.75rem", "margin-top": "0.75rem" } } },
                  ],
                },
                {
                  tag: "div", key: "panel",
                  style: {
                    base: { display: "flex", "flex-direction": "column", "row-gap": "1.75rem", ...pad("1.5rem"), ...radius("token(radius-card)"), ...t("panel") },
                    lg: { ...pad("2.75rem"), "row-gap": "2.25rem" },
                  },
                  children: [
                    {
                      tag: "div", key: "panel-head",
                      style: { base: { display: "flex", "justify-content": "space-between", "align-items": "baseline", "column-gap": "1.5rem" } },
                      children: [
                        { tag: "h3", key: "panel-title", bind: "panelTitle", style: { base: { ...serifType({ "font-size": "1.625rem", "line-height": "1.1" }), ...t("panel-title") }, lg: { "font-size": "2rem" } } },
                        { tag: "div", key: "panel-count", bind: "count", if: "showCount", style: { base: { ...bodyType({ "font-size": "0.9375rem", "line-height": "1.3", "white-space": "nowrap" }), ...t("panel-count") } } },
                      ],
                    },
                    dashed("rule-top"),
                    {
                      tag: "div", key: "services",
                      style: { base: { display: "flex", "flex-direction": "column", "align-items": "flex-start", "row-gap": "0.875rem" } },
                      children: [
                        { ...pill({ key: "featured", bind: "featured", href: "featuredHref" }), if: "showFeatured" },
                        {
                          tag: "div", key: "tags", repeat: "tags",
                          style: { base: { display: "flex", "flex-wrap": "wrap", "align-items": "center", "column-gap": "0.625rem", "row-gap": "0.625rem" } },
                          children: [{
                            tag: "div", key: "tag", bind: "item.label",
                            style: {
                              base: {
                                ...bodyType({ "font-size": "0.9375rem", "line-height": "1.2" }),
                                ...pad({ top: "0.75rem", right: "1rem" }), ...radius("token(radius)"), ...border("token(line)"), ...t("tag"),
                              },
                            },
                          }],
                        },
                      ],
                    },
                    dashed("rule-bottom"),
                    {
                      tag: "div", key: "facts", repeat: "facts", if: "showFacts",
                      style: {
                        base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "1.25rem", "column-gap": "1.5rem" },
                        md: { "grid-template-columns": "repeat(3, minmax(0, 1fr))" },
                      },
                      children: [{
                        tag: "div", key: "fact",
                        style: { base: { display: "flex", "flex-direction": "column", "row-gap": "0.5rem" } },
                        children: [
                          { tag: "div", key: "fact-label", bind: "item.label", style: { base: { ...bodyType({ "font-size": "0.875rem", "line-height": "1.3" }), ...t("fact-label") } } },
                          { tag: "div", key: "fact-value", bind: "item.value", style: { base: { ...bodyType({ "font-size": "1.125rem", "line-height": "1.3" }), ...t("fact-value") } } },
                        ],
                      }],
                    },
                  ],
                },
              ],
            }],
          }],
        }],
      },
    ],
  },
};
