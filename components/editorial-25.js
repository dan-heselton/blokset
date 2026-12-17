// Selected work: a full-bleed photograph crossed by thin rules, a top-right uppercase headline,
// bottom-left active project details, and bottom-right thumbnail tabs that switch the featured project.
import { inset0, themeBase, themeVariant } from "./_lib/themes.js";
import { bodyType, capsType, columnRule, eyebrow, hairline, heading, shade } from "./_lib/editorial.js";

const THEME = {
  section: { "background-color": "card" },
};
const t = (key) => themeBase("dark", THEME[key]);
const inverse = { color: "token(text-inverse)" };
const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=2000&q=80`, alt });

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-25",
  prefix: "editorial25",
  name: "Selected work / Thumbnail switcher",
  category: "editorial",
  description: "A full-bleed interior showcase divided by hairline rules, where clicking a bottom-right project thumbnail switches the background photograph and bottom-left monograph.",

  props: {
    showEyebrow: { type: "boolean", default: true },
    eyebrow: { type: "text", default: "Selected work" },
    heading: { type: "text", default: "Shaped by intention, one project at a time." },
    showCategories: { type: "boolean", default: true },
    categories: { type: "text", default: "/ ALL /   RESIDENTIAL   HOSPITALITY   WORKSPACE" },
    showRules: { type: "boolean", default: true, description: "Draw the architectural hairline grid." },
    projects: {
      type: "list",
      fields: { title: "text", meta: "text", summary: "text", linkLabel: "text", href: "link", image: "image" },
      default: [
        {
          title: "Kumo Hotel",
          meta: "HOSPITALITY  /  OSAKA, JAPAN  /  2024  /  1,200 M²",
          summary: "A boutique hotel of lacquered wood, paper screens and low light, designed for slow mornings and quiet evenings.",
          linkLabel: "View Project  ↗",
          href: "#",
          image: photo("1618221195710-dd6b41faaea6", "Warm timber-panelled lounge interior with low dark chairs"),
        },
        {
          title: "Hinoki House",
          meta: "RESIDENTIAL  /  KYOTO, JAPAN  /  2023  /  460 M²",
          summary: "A two-storey timber residence arranged around an interior courtyard, finished in cypress and lime plaster.",
          linkLabel: "View Project  ↗",
          href: "#",
          image: photo("1600585152220-90363fe7e115", "Minimal architectural room with warm wood and pale stone"),
        },
        {
          title: "Sora Studio",
          meta: "WORKSPACE  /  TOKYO, JAPAN  /  2024  /  680 M²",
          summary: "A daylight design studio built from smoked oak joinery, acoustic linen walls, and a single twelve-seat reading table.",
          linkLabel: "View Project  ↗",
          href: "#",
          image: photo("1497366216548-37526070297c", "Quiet architectural workspace with timber tables and soft daylight"),
        },
      ],
    },
  },

  variants: {
    theme: themeVariant({ default: "dark", options: ["dark", "light"], map: THEME, label: "Base color" }),
    overlay: {
      label: "Overlay",
      default: "medium",
      options: {
        subtle: { label: "Subtle", styles: { "panel-shade": { base: { "background-image": "linear-gradient(to bottom, token(shade-mid), token(shade-clear) 45%, token(shade-mid))" } } } },
        medium: null,
        strong: { label: "Strong", styles: { "panel-shade": { base: { "background-image": "linear-gradient(to bottom, token(shade-strong), token(shade-mid) 45%, token(shade-strong))" } } } },
      },
    },
  },

  motion: {
    enter: { preset: "fade-up", stagger: 0.08, targets: ["eyebrow", "heading", "thumbs"] },
  },

  tree: {
    role: "section",
    attrs: { "data-blok-tabs": "" },
    style: { base: { ...t("section"), position: "relative", isolation: "isolate", overflow: "hidden", "background-color": "token(ink)" } },
    children: [
      {
        tag: "div", key: "panels", repeat: "projects",
        style: { base: { ...inset0, "z-index": "0" } },
        children: [{
          tag: "div", key: "panel", attrs: { "data-blok-tab-panel": "" },
          style: { base: { ...inset0, display: "flex", "flex-direction": "column", "justify-content": "flex-end" } },
          children: [
            { tag: "img", key: "panel-image", bind: "item.image", style: { base: { ...inset0, width: "100%", height: "100%", "object-fit": "cover" } } },
            shade("panel-shade", "to bottom", "token(shade-mid), token(shade-clear) 45%, token(shade-strong)"),
            {
              role: "gutter",
              children: [{
                role: "container", size: "large",
                children: [{
                  tag: "div", key: "panel-content",
                  style: {
                    base: { position: "relative", "z-index": "2", display: "flex", "flex-direction": "column", "align-items": "flex-start", "row-gap": "0.875rem", "padding-bottom": "13rem", "max-width": "26rem" },
                    lg: { "padding-bottom": "3.5rem" },
                  },
                  children: [
                    { tag: "h3", key: "panel-title", bind: "item.title", style: { base: { ...capsType({ "font-size": "1.875rem", "line-height": "1.08", "letter-spacing": "0.015em" }), ...inverse }, lg: { "font-size": "2.375rem" } } },
                    { tag: "div", key: "panel-meta", bind: "item.meta", style: { base: { "font-family": "token(font-mono)", "font-size": "0.6875rem", "line-height": "1.5", "letter-spacing": "0.08em", "text-transform": "uppercase", color: "token(surface-muted)" } } },
                    { tag: "p", key: "panel-summary", bind: "item.summary", style: { base: { ...bodyType({ "font-size": "0.9375rem", "line-height": "1.55" }), color: "token(surface-muted)" } } },
                    {
                      tag: "a", key: "panel-link", bind: "item.linkLabel", href: "item.href",
                      style: { base: { "font-size": "0.875rem", "line-height": "1.2", "text-decoration": "none", "padding-bottom": "0.35rem", "border-bottom-width": "1px", "border-bottom-style": "solid", "border-bottom-color": "token(text-inverse)", "white-space": "pre", ...inverse } },
                    },
                  ],
                }],
              }],
            },
          ],
        }],
      },
      {
        tag: "div", key: "rules", if: "showRules", decorative: true,
        style: { base: { ...inset0, "z-index": "1", "pointer-events": "none" } },
        children: [
          columnRule("rule-1", "10%", "token(line-inverse)"),
          columnRule("rule-2", "34%", "token(line-inverse)"),
          columnRule("rule-3", "66%", "token(line-inverse)"),
          columnRule("rule-4", "90%", "token(line-inverse)"),
          hairline("rule-top", { top: "14rem", left: "0", right: "0" }, "token(line-inverse)"),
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
                base: { position: "relative", "z-index": "2", display: "flex", "flex-direction": "column", "justify-content": "space-between", "row-gap": "18rem", "min-height": "40rem" },
                lg: { "min-height": "48rem", "row-gap": "16rem" },
              },
              children: [
                {
                  tag: "div", key: "top",
                  style: {
                    base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "1.5rem", "column-gap": "0rem", "align-items": "start" },
                    lg: { "grid-template-columns": "1fr 1.2fr", "column-gap": "3rem" },
                  },
                  children: [
                    eyebrow({ style: "slash", color: inverse }),
                    heading({ type: capsType, size: ["1.875rem", "2.375rem", "2.75rem"], color: inverse, extra: { "line-height": "1.12", "letter-spacing": "0.015em" } }),
                  ],
                },
                {
                  tag: "div", key: "bottom-bar",
                  style: {
                    base: { display: "flex", "flex-direction": "column", "align-items": "flex-start", "row-gap": "1rem", "margin-top": "auto" },
                    lg: { "align-items": "flex-end" },
                  },
                  children: [
                    {
                      tag: "div", key: "categories", bind: "categories", if: "showCategories",
                      style: { base: { "font-family": "token(font-mono)", "font-size": "0.6875rem", "line-height": "1.4", "letter-spacing": "0.08em", "text-transform": "uppercase", "white-space": "pre-wrap", color: "token(surface-muted)" } },
                    },
                    {
                      tag: "div", key: "thumbs", repeat: "projects",
                      style: { base: { display: "grid", "grid-template-columns": "repeat(3, minmax(0, 1fr))", "column-gap": "0.75rem", width: "100%", "max-width": "24rem" } },
                      children: [{
                        tag: "div", key: "thumb", attrs: { "data-blok-tab": "" },
                        style: { base: { display: "flex", "flex-direction": "column", "row-gap": "0.5rem", cursor: "pointer" } },
                        children: [
                          { tag: "img", key: "thumb-image", bind: "item.image", style: { base: { display: "block", width: "100%", "aspect-ratio": "4 / 3", "object-fit": "cover" } } },
                          { tag: "div", key: "thumb-title", bind: "item.title", style: { base: { "font-family": "token(font-mono)", "font-size": "0.6875rem", "line-height": "1.2", "letter-spacing": "0.06em", "text-transform": "uppercase", ...inverse } } },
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
