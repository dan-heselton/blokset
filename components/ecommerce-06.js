import { across, box, copy, folio, label, plate, rule, stack, text } from "./_lib/folio.js";
import { imprint, pieces, productLink, shopLinks, shopTitle } from "./_lib/shop.js";
import { caption, grid } from "./_lib/studies.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "ecommerce-06", prefix: "ecommerce6", category: "collection", name: "Collection / Under £200",
  description: "A price-led gift index previews the chosen object beside its material, price and store link.",
  props: {
    heading: text("Under £200"), edition: imprint("The gift edit"), hint: text("Select a piece to preview it."), ...shopLinks,
    preview: { type: "image", default: pieces.vessels.image },
    gifts: { type: "list", fields: { name: "text", material: "text", price: "text", image: "image", url: "link" },
      default: [["vessels", "Stoneware"], ["lamp", "Spun steel"], ["stool", "Ash"]].map(([key, material]) => {
        const { name, price, image } = pieces[key];
        return { name, price, image, material, url: "#" };
      }) },
  },
  ...folio(box("component", { base: stack("2rem") }, [
    box("head", { base: { ...across, "flex-wrap": "wrap", "row-gap": "1rem" } }, [shopTitle(), copy("edition", label)]),
    box("index", grid("1fr 1.45fr", "6%", { "align-items": "center" }), [
      box("picture", { base: {} }, [plate("preview", "2 / 1", "1 / 1")], { attrs: { "data-blok-swap-figure": "" } }),
      box("directory", { base: stack("1rem") }, [
        copy("hint", caption),
        box("list", { base: stack("0") }, [
          box("item", { base: { ...stack("0"), ...rule, "border-top-color": "token(line-inverse)" } }, [
            box("entry", { base: { ...across, "align-items": "center", cursor: "pointer", "padding-top": "1.25rem", "padding-bottom": "1.25rem" } }, [
              copy("number", label, "@index"),
              box("identity", { base: { ...stack("0.35rem"), "flex-grow": "1" } }, [
                shopTitle({ key: "name", tag: "h3", bind: "item.name", size: ["1.625rem", "2rem", "2.75rem"] }), copy("material", caption, "item.material"),
              ]), copy("price", label, "item.price"),
            ], { attrs: { "data-blok-swap-row": "", "data-blok-src": "=item.image.src", "data-blok-alt": "=item.image.alt" } }),
            productLink("link", "item.url"),
          ]),
        ], { repeat: "gifts" }),
      ]),
    ]),
  ], { attrs: { "data-blok-swap": "" } }), "dark", {}, { item: { "border-top-color": "line" } }),
};
