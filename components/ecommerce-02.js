import { across, box, copy, folio, label, plate, stack, text } from "./_lib/folio.js";
import { imprint, pieces, productLink, shopLinks, shopTitle } from "./_lib/shop.js";
import { caption } from "./_lib/studies.js";
import { pad } from "./_lib/themes.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "ecommerce-02", prefix: "ecommerce2", category: "collection", name: "Collection / Shop by use",
  description: "Filter a priced collection by seating, lighting or objects without leaving the shelf.",
  props: {
    heading: text("The workshop shelf"), edition: imprint("Shop"), ...shopLinks,
    all: text("All pieces"), seating: text("Seating"), lighting: text("Lighting"), objects: text("Objects"),
    products: { type: "list", fields: { image: "image", name: "text", price: "text", group: "text", url: "link" },
      default: Object.values(pieces).map(piece => ({ ...piece, url: "#" })) },
  },
  ...folio(box("component", { base: stack("1.5rem") }, [
    copy("edition", label),
    box("head", { base: { ...across, "flex-wrap": "wrap", "row-gap": "1rem", "align-items": "center" } }, [
      shopTitle(), box("filters", { base: { display: "flex", "flex-wrap": "wrap", "column-gap": "0.25rem" } },
        ["all", "seating", "lighting", "objects"].map(key => ({
          ...copy(key, { ...caption, ...pad({ top: "0.875rem", right: "0.6rem" }), cursor: "pointer" }), attrs: { "data-blok-filter-chip": key },
        }))),
    ]),
    box("shelf", { base: { display: "grid", "grid-template-columns": "repeat(2, minmax(0, 1fr))", "column-gap": "1rem", "row-gap": "2rem" },
      lg: { "grid-template-columns": "repeat(4, minmax(0, 1fr))" } }, [
      box("product", { base: stack("0.75rem") }, [
        { ...plate("photo", "4 / 5", null, "item.image", { "object-position": "30% center" }), attrs: { "data-blok-reveal": "clip", "data-blok-subtle": "" } },
        box("line", { base: { ...across, "flex-wrap": "wrap", "row-gap": "0.5rem" } }, [copy("name", caption, "item.name"), copy("price", label, "item.price")]),
        productLink("link", "item.url"),
      ], { attrs: { "data-blok-filter-card": "", "data-blok-group": "=item.group" } }),
    ], { repeat: "products", attrs: { "aria-live": "polite" } }),
  ], { attrs: { "data-blok-filter": "" } })),
};
