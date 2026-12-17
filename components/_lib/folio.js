import { bodyType, serifType } from "./editorial.js";
import { mono, themeBase, themeVariant } from "./themes.js";

export const text = (value) => ({ type: "text", default: value });
export const photo = (id, alt) => ({ src: `https://images.unsplash.com/photo-${id}?w=1800&q=80`, alt });
export const image = (id, alt, priority = false) => ({ type: "image", default: photo(id, alt), priority });
export const action = (label, href = "#") => ({
  showLink: { type: "boolean", default: href !== "#", description: "Enable after setting the destination URL." }, linkLabel: text(label), link: { type: "link", default: href },
});
export const link = (extra = {}) => ({
  tag: "a", key: "link", if: "showLink", bind: "linkLabel", href: "link",
  style: { base: { color: "inherit", "text-underline-offset": "0.35em", "line-height": "1.6", ...extra } },
});
export const stack = (gap) => ({ display: "flex", "flex-direction": "column", "row-gap": gap });
export const across = {
  display: "flex", "justify-content": "space-between", "align-items": "baseline", "column-gap": "1rem",
};
export const rule = { "border-top-width": "1px", "border-top-style": "solid", "border-top-color": "token(line)" };
export const label = { ...mono(), "font-size": "0.75rem" };
export const italic = serifType({ "font-style": "italic", "font-size": "1.375rem" });
export const box = (key, style, children, extra = {}) => ({ tag: "div", key, style, children, ...extra });
export const copy = (key, base = {}, bind = key) => ({ tag: "p", key, bind, style: { base: bodyType(base) } });
export const plate = (key, ratio, wide, bind = key, extra = {}) => ({
  tag: "img", key, bind,
  style: {
    base: { display: "block", width: "100%", "object-fit": "cover", "aspect-ratio": ratio, ...extra },
    ...(wide ? { md: { "aspect-ratio": wide } } : {}),
  },
});

export function folio(component, theme = "light", variants = {}, slots = {}) {
  const map = { section: { "background-color": "bg", color: "fg" }, ...slots };
  return {
    variants: { theme: themeVariant({ default: theme, map }), ...variants },
    tree: {
      role: "section", style: { base: { ...themeBase(theme, map.section), overflow: "hidden" } },
      children: [{ role: "gutter", children: [{ role: "container", size: "large", children: [
        { role: "section-padding", size: "large", children: [component] },
      ] }] }],
    },
  };
}
