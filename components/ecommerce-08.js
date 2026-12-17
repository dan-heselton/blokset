import { fill, shade } from "./_lib/editorial.js";
import { action, across, box, copy, folio, image, label, link, stack, text } from "./_lib/folio.js";
import { imprint, shopTitle } from "./_lib/shop.js";
import { caption } from "./_lib/studies.js";
import { pad } from "./_lib/themes.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "ecommerce-08", prefix: "ecommerce8", category: "resources", name: "Care / After the first year",
  description: "A panoramic upholstery care guide pairs a close fabric study with a three-step maintenance schedule.",
  props: {
    edition: imprint("Care notes 01"), heading: text("Living with linen"), material: text("Upholstery / Linen blend"),
    fabric: image("1567016432779-094069958ea5", "Close view of a rust-coloured sofa with a pale woven cushion"),
    steps: { type: "list", fields: { when: "text", task: "text", note: "text" }, default: [
      { when: "Every week", task: "Brush lightly", note: "Use a soft upholstery brush to lift dust along the seams." },
      { when: "Every month", task: "Turn the cushions", note: "Swap the end cushions and rotate the seats to spread the wear." },
      { when: "After a spill", task: "Blot, don’t rub", note: "Lift excess liquid with a clean white cloth. Check the care label before treating a mark." },
    ] }, ...action("Read the full care guide"),
  },
  ...folio(box("component", { base: stack("1.75rem") }, [
    box("banner", { base: { position: "relative", overflow: "hidden", ...stack("5rem"), "justify-content": "space-between", "min-height": "19rem", ...pad("1.5rem"), color: "token(surface)", "background-color": "token(ink)" },
      md: { ...pad("2.5rem"), "min-height": "22rem" } }, [
      { ...fill("fabric", "fabric"), attrs: { "data-blok-scroll": "zoom", "data-blok-subtle": "" } },
      shade("wash", "to right", "token(shade-strong), token(shade-clear) 90%"),
      copy("edition", { ...label, position: "relative" }),
      shopTitle({ extra: { position: "relative", "max-width": "10ch", "line-height": "1.02" } }),
    ]),
    box("steps", { base: { display: "grid", "grid-template-columns": "1fr", "column-gap": "6%", "row-gap": "1.5rem" }, md: { "grid-template-columns": "repeat(3, minmax(0, 1fr))" } }, [
      box("step", { base: stack("0.625rem") }, [
        copy("when", label, "item.when"), shopTitle({ key: "task", tag: "h3", bind: "item.task", size: ["1.75rem", "2rem"] }),
        copy("note", { ...caption, "max-width": "36ch" }, "item.note"),
      ]),
    ], { repeat: "steps" }),
    box("foot", { base: { ...across, "flex-wrap": "wrap", "row-gap": "1rem" } }, [copy("material", label), link()]),
  ])),
};
