// Shared pieces for the editorial sections (editorial-10 and up): one type scale, one set of
// eyebrows, and the thin line-art used over photographs. Folders under components/ are not components.
import { inset0, mono, radius } from "./themes.js";

/** Responsive font sizes as a style object: [base, md, lg]. */
export function sizes([base, md, lg], extra = {}) {
  return {
    base: { "font-size": base, ...extra },
    ...(md ? { md: { "font-size": md } } : {}),
    ...(lg ? { lg: { "font-size": lg } } : {}),
  };
}

/** Newsreader at the one weight the catalog loads. */
export const serifType = (extra = {}) => ({
  "margin-top": "0", "margin-bottom": "0",
  "font-family": "token(font-serif)", "font-weight": "500", "line-height": "1.12", "letter-spacing": "-0.015em",
  ...extra,
});

/** Inter Tight at a lighter editorial weight than the marketing headers. */
export const displayType = (extra = {}) => ({
  "margin-top": "0", "margin-bottom": "0",
  "font-family": "token(font-display)", "font-weight": "500", "line-height": "1.08", "letter-spacing": "-0.025em",
  ...extra,
});

/** Spaced uppercase serif, for the quieter, architectural sections. */
export const capsType = (extra = {}) => serifType({ "text-transform": "uppercase", "letter-spacing": "0.02em", "line-height": "1.15", ...extra });

/** Body copy. */
export const bodyType = (extra = {}) => ({
  "margin-top": "0", "margin-bottom": "0", "font-size": "1rem", "line-height": "1.6", ...extra,
});

/** A heading node with responsive sizes. */
export function heading({ key = "heading", bind = "heading", tag = "h2", type = serifType, size = ["2.25rem", "3rem", "3.5rem"], color = {}, extra = {}, attrs }) {
  const s = sizes(size);
  return {
    tag, key, bind, ...(attrs ? { attrs } : {}),
    style: { ...s, base: { ...type(extra), ...s.base, ...color } },
  };
}

/**
 * Eyebrow. `style`:
 *   "glyph"  → accent ✳ then a sentence-case label
 *   "dot"    → small round dot then a sentence-case label
 *   "slash"  → / LABEL / in small caps
 *   "italic" → a Newsreader italic word, larger
 *   "mono"   → the catalog's mono eyebrow
 */
export function eyebrow({ style = "glyph", color = {}, glyphColor = { color: "token(accent)" }, bind = "eyebrow", key = "eyebrow", extra = {} }) {
  const row = (children) => ({
    tag: "div", key, if: "showEyebrow",
    style: { base: { display: "flex", "align-items": "center", "column-gap": "0.625rem", ...extra } },
    children,
  });
  const label = (labelStyle) => ({ tag: "div", key: `${key}-label`, bind, style: { base: { ...labelStyle, ...color } } });
  if (style === "mono") return { tag: "div", key, bind, if: "showEyebrow", style: { base: { ...mono(), ...color, ...extra } } };
  if (style === "italic") {
    return {
      tag: "div", key, bind, if: "showEyebrow",
      style: { base: { "font-family": "token(font-serif)", "font-style": "italic", "font-weight": "500", "font-size": "1.375rem", "line-height": "1.2", ...color, ...extra } },
    };
  }
  if (style === "slash") {
    const slash = (k) => ({ tag: "div", key: `${key}-${k}`, text: "/", decorative: true, style: { base: { "font-size": "0.75rem", opacity: "0.6", ...color } } });
    return row([slash("open"), label({ "font-family": "token(font-serif)", "font-size": "0.875rem", "line-height": "1.3", "letter-spacing": "0.06em", "text-transform": "uppercase" }), slash("close")]);
  }
  if (style === "dot") {
    return row([
      { tag: "div", key: `${key}-dot`, decorative: true, style: { base: { width: "0.4375rem", height: "0.4375rem", "flex-shrink": "0", ...radius("999px"), "background-color": glyphColor.color } } },
      label({ "font-size": "0.9375rem", "line-height": "1.3" }),
    ]);
  }
  return row([
    { tag: "div", key: `${key}-glyph`, text: "✳", decorative: true, style: { base: { "font-size": "1.125rem", "line-height": "1", ...glyphColor } } },
    label({ "font-size": "0.9375rem", "line-height": "1.3" }),
  ]);
}

/** A small square marker, centered on a point given as percentages of the parent. */
export function marker(key, { top, left, color = "token(surface-muted)", size = "0.5rem" }) {
  return {
    tag: "div", key, decorative: true,
    style: {
      base: {
        position: "absolute", top, left, width: size, height: size,
        transform: "translate(-50%, -50%)", "background-color": color,
      },
    },
  };
}

/** One-pixel rule placed absolutely. Pass top/left/width for a horizontal rule, or top/bottom/left for a vertical one. */
export function hairline(key, place, color = "token(surface-muted)") {
  const vertical = place.bottom !== undefined;
  return {
    tag: "div", key, decorative: true,
    style: {
      base: {
        position: "absolute", ...place,
        ...(vertical ? { width: "1px" } : { height: "1px" }),
        "background-color": color,
      },
    },
  };
}

/** An outlined circle or arc. `sides` limits which border sides draw (top, right, bottom, left). */
export function ring(key, place, { color = "token(surface-muted)", sides = ["top", "right", "bottom", "left"] } = {}) {
  const border = {};
  for (const side of ["top", "right", "bottom", "left"]) {
    border[`border-${side}-width`] = sides.includes(side) ? "1px" : "0px";
    border[`border-${side}-style`] = "solid";
    border[`border-${side}-color`] = color;
  }
  return {
    tag: "div", key, decorative: true,
    style: { base: { position: "absolute", ...place, ...border, ...radius("999px") } },
  };
}

/** A photograph that fills its frame. */
export function fill(key, bind, extra = {}) {
  return { tag: "img", key, bind, style: { base: { ...inset0, width: "100%", height: "100%", "object-fit": "cover", ...extra } } };
}

/** A shade layer over a photograph. `direction` is a CSS gradient direction. */
export function shade(key, direction = "to bottom", stops = "token(shade-clear), token(shade-mid)") {
  return {
    tag: "div", key, decorative: true,
    style: { base: { ...inset0, "background-image": `linear-gradient(${direction}, ${stops})` } },
  };
}

/** A pill link with a small square arrow tile, as used on project labels. */
export function pill({ key = "pill", bind, href, arrow = "↗", tone = "accent" }) {
  const toneStyle = tone === "accent"
    ? { "background-color": "token(accent)", color: "token(ink)" }
    : { "background-color": "token(ink)", color: "token(surface)" };
  return {
    tag: "a", key, href,
    style: {
      base: {
        display: "inline-flex", "align-items": "center", "column-gap": "0.75rem",
        "padding-top": "0.3125rem", "padding-bottom": "0.3125rem", "padding-left": "0.875rem", "padding-right": "0.3125rem",
        ...radius("token(radius)"), "text-decoration": "none", "font-size": "0.9375rem", "line-height": "1.2", ...toneStyle,
      },
    },
    children: [
      { tag: "div", key: `${key}-label`, bind },
      {
        tag: "div", key: `${key}-arrow`, text: arrow, decorative: true,
        style: {
          base: {
            display: "flex", "align-items": "center", "justify-content": "center", width: "1.875rem", height: "1.875rem",
            ...radius("0.375rem"), "background-color": "token(surface)", color: "token(ink)", "font-size": "0.875rem",
          },
        },
      },
    ],
  };
}

/** A full-height column rule for the visible-grid sections. */
export function columnRule(key, left, color) {
  return {
    tag: "div", key, decorative: true,
    style: { base: { position: "absolute", top: "0", bottom: "0", left, width: "1px", "background-color": color, display: "none" }, lg: { display: "block" } },
  };
}
