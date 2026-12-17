import { heading } from "./editorial.js";
import { box, copy, label, photo, stack, text } from "./folio.js";
import { caption } from "./studies.js";

export const pieces = {
  stool: { name: "Counter stool", price: "£185", group: "seating", image: photo("1503602642458-232111445657", "Pale ash stool on a blue ground") },
  lamp: { name: "Bell pendant", price: "£145", group: "lighting", image: photo("1513506003901-1e6a229e2d15", "White pendant light against a teal wall") },
  chair: { name: "Field chair", price: "£360", group: "seating", image: photo("1598300042247-d088f8ab3a91", "Upholstered grey chair on timber legs") },
  vessels: { name: "Bottle trio", price: "£96", group: "objects", image: photo("1565193566173-7a0ee3dbe261", "Three slender grey ceramic vessels") },
};
export const imprint = section => text(`Mara Bell / ${section}`);
export const shopTitle = (options = {}) => heading({ size: ["2.625rem", "3.5rem", "4.75rem"], extra: { "line-height": "1.02" }, ...options });
export const choice = (key, bind, attrs) => ({
  ...copy(key, { ...caption, cursor: "pointer", "padding-top": "0.875rem", "padding-bottom": "0.875rem", "text-decoration": "underline", "text-underline-offset": "0.35em" }, bind), attrs,
});
export const panel = (key, i, children) => box(`${key}-panel`, { base: {} }, [
  box(`${key}-body`, { base: stack("1rem") }, children),
], { attrs: { "data-blok-tab-panel": "", ...(i ? { hidden: "" } : {}) } });
export const shopLinks = {
  showLinks: { type: "boolean", default: false, description: "Set each product URL before enabling shopping links." },
  linkLabel: text("View product"),
};
export const productLink = (key, href) => ({
  tag: "a", key, href, bind: "linkLabel", if: "showLinks",
  style: { base: { ...label, color: "inherit", "text-underline-offset": "0.35em", "align-self": "flex-start", "padding-top": "0.75rem", "padding-bottom": "0.75rem" } },
});
