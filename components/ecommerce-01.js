import { fill, shade } from "./_lib/editorial.js";
import { action, across, box, copy, folio, image, label, link, stack, text } from "./_lib/folio.js";
import { imprint, shopTitle } from "./_lib/shop.js";
import { caption } from "./_lib/studies.js";
import { pad } from "./_lib/themes.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "ecommerce-01", prefix: "ecommerce1", category: "hero", name: "Hero / Workshop collection",
  description: "A seasonal shop cover with a slowly widening room view and a featured piece in the margin.",
  props: {
    edition: imprint("Collection 04"), heading: text("A place to linger."), origin: text("Bath, England"),
    introduction: text("A chair you can pull up to breakfast and still be sitting in at lunch."),
    room: image("1519710164239-da123dc03ef4", "A woven chair and small round table beside a bright window", true),
    featured: text("01 / Breakfast chair"), price: text("£285"), ...action("Shop the collection"),
  },
  ...folio(box("component", { base: stack("1rem") }, [
    box("mast", { base: across }, [copy("edition", label), copy("origin", label)]),
    box("cover", { base: { position: "relative", overflow: "hidden", ...stack("6rem"), "justify-content": "space-between", "min-height": "30rem", ...pad("1.5rem"), color: "token(surface)", "background-color": "token(ink)" },
      md: { "min-height": "34rem", ...pad("3rem") } }, [
      { ...fill("room", "room", { "object-position": "67% 55%" }), attrs: { "data-blok-scroll": "zoom", "data-blok-subtle": "" } },
      shade("shade", "to right", "token(shade-strong), token(shade-mid) 48%, token(shade-clear)"),
      box("opening", { base: { position: "relative", ...stack("1rem"), "align-items": "flex-start" } }, [
        shopTitle({ tag: "h1", size: ["3.25rem", "5rem", "6rem"], extra: { "max-width": "9ch", "line-height": "1" } }),
        copy("introduction", { "max-width": "28ch" }), link(caption),
      ]),
      box("credit", { base: { position: "relative", ...across, "align-self": "flex-end", ...pad("1rem"), color: "token(ink)", "background-color": "token(surface)" } }, [copy("featured", caption), copy("price", label)]),
    ]),
  ])),
};
