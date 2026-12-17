import { across, box, copy, folio, label, plate, rule, stack, text } from "./_lib/folio.js";
import { choice, imprint, panel, pieces, productLink, shopLinks, shopTitle } from "./_lib/shop.js";
import { caption, grid } from "./_lib/studies.js";

const packs = [["single", "Single", pieces.stool.price, "One stool / ready to ship"], ["pair", "Pair", "£350", "Two stools / save £20"], ["four", "Set of four", "£680", "Four stools / save £60"]];

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "ecommerce-03", prefix: "ecommerce3", category: "product", name: "Product / Set builder",
  description: "Choose a single stool, pair or set of four to see the pack price, savings and matching purchase link.",
  props: {
    edition: imprint("Seating 01"), heading: text(pieces.stool.name), photo: { type: "image", default: pieces.stool.image },
    note: text("A solid ash seat with two footrest heights. Turn it a quarter turn to change your footing."),
    dimensions: text("32 cm wide / 72 cm high"), finish: text("Ash / Clear oil"), ...shopLinks, linkLabel: text("Shop this set"),
    ...Object.fromEntries(packs.flatMap(([key, name, price, summary]) => [[key, text(name)], [`${key}Price`, text(price)], [`${key}Summary`, text(summary)], [`${key}Url`, { type: "link", default: "#" }]])),
  },
  ...folio(box("component", grid("1.25fr 1fr", "8%", { "align-items": "center" }), [
    plate("photo", "5 / 4", "1 / 1"),
    box("order", { base: stack("1.5rem") }, [
      copy("edition", label), shopTitle(), copy("note", { "max-width": "36ch" }),
      box("choices", { base: { display: "flex", "column-gap": "1.5rem", "flex-wrap": "wrap" } }, packs.map(([key]) => choice(key, key, { "data-blok-tab": "" }))),
      box("prices", { base: { ...rule, "padding-top": "1.25rem" } }, packs.map(([key], i) => panel(key, i, [
        box(`${key}-total`, { base: { ...across, "align-items": "center" } }, [
          copy(`${key}-price`, { ...caption, "font-size": "2.25rem" }, `${key}Price`), copy(`${key}-summary`, caption, `${key}Summary`),
        ]), productLink(`${key}-link`, `${key}Url`),
      ])), { attrs: { "aria-live": "polite" } }),
      box("spec", { base: { ...across, ...rule, "padding-top": "1rem", "flex-wrap": "wrap", "row-gap": "0.5rem" } }, [copy("dimensions", label), copy("finish", label)]),
    ]),
  ], { attrs: { "data-blok-tabs": "" } }), "light", {}, { prices: { "border-top-color": "line" }, spec: { "border-top-color": "line" } }),
};
