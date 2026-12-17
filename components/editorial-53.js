import { heading } from "./_lib/editorial.js";
import { action, box, copy, folio, image, italic, label, link, plate, stack, text } from "./_lib/folio.js";
import { windowPlate } from "./_lib/spreads.js";
import { grid } from "./_lib/studies.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-53", prefix: "editorial53", category: "editorial",
  name: "Details / Supper menu",
  description: "A supper menu in a quiet margin beside two overlapping food photographs, from first course to dessert.",
  props: {
    heading: text("Sunday supper"), price: text("Three courses / £48"),
    starter: image("1512621776951-a57141f2eefd", "Fresh leaves, vegetables and herbs in a bowl"),
    dessert: image("1528207776546-365bb710ee93", "Stack of pancakes with berries on a red plate"),
    courses: { type: "list", fields: { dish: "text", detail: "text" }, default: [
      { dish: "Garden leaves", detail: "Shallot vinaigrette, soft herbs, rye crumbs" },
      { dish: "Roast sea trout", detail: "Braised fennel, new potatoes, sorrel butter" },
      { dish: "Buckwheat pancakes", detail: "Blackcurrants, raspberries, Jersey cream" },
    ] }, ...action("Book a table"),
  },
  ...folio(box("component", grid("1.4fr 1fr", "8%", { "align-items": "center" }), [
    box("setting", { base: { position: "relative", "padding-bottom": "12%", "padding-right": "9%" } }, [
      windowPlate("starter", "starter", "5 / 4", "1 / 1"),
      box("last-course", { base: { position: "absolute", width: "38%", bottom: "0", right: "0" } }, [plate("dessert", "1 / 1")], { attrs: { "data-blok-depth": "-0.12" } }),
    ]),
    box("menu", { base: { ...stack("1.65rem"), "align-items": "flex-start" } }, [
        heading({ size: ["2.875rem", "3.5rem", "4.625rem"], extra: { "font-style": "italic" } }),
        copy("price", label),
        box("courses", { base: stack("2rem") }, [
          box("course", { base: stack("0.5rem") }, [
            heading({ tag: "h3", key: "dish", bind: "item.dish", size: ["1.625rem", "2rem"] }),
            copy("detail", {}, "item.detail"),
          ]),
        ], { repeat: "courses" }), link(italic),
      ]),
  ])),
};
