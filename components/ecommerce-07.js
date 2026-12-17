import { across, action, box, copy, folio, image, label, link, rule, stack, text } from "./_lib/folio.js";
import { imprint, shopTitle } from "./_lib/shop.js";
import { windowPlate } from "./_lib/spreads.js";
import { caption, grid } from "./_lib/studies.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "ecommerce-07", prefix: "ecommerce7", category: "faq", name: "FAQ / Delivery desk",
  description: "An expandable delivery and returns guide keeps costs and timings visible before a shopper opens the details.",
  props: {
    heading: text("Getting it home"), edition: imprint("Delivery & returns"),
    room: image("1493663284031-b7e3aefcae8e", "A sofa and coffee table in a light-filled sitting room"),
    options: { type: "list", fields: { name: "text", summary: "text", detail: "text" }, default: [
      { name: "Workshop pickup", summary: "Free", detail: "Collect from our Bath workshop on Friday or Saturday. We’ll confirm a time when your piece is wrapped and ready." },
      { name: "Small parcels", summary: "£6", detail: "Lighting and ceramics travel by tracked post. Allow three to five working days after dispatch." },
      { name: "Furniture delivery", summary: "From £35", detail: "We’ll agree a day before we load the van. Measure the narrowest doorway, stair turn and landing along the route." },
      { name: "Returns", summary: "14 days", detail: "Contact the workshop within 14 days of delivery. Keep the original wrapping so we can arrange a safe journey back." },
    ] }, ...action("Contact the workshop"),
  },
  ...folio(box("component", grid("1.2fr 1fr", "8%", { "align-items": "center" }), [
    box("desk", { base: stack("1.5rem") }, [
      copy("edition", label), shopTitle(),
      box("options", { base: stack("0") }, [
        box("item", { base: rule }, [
          box("trigger", { base: { ...across, "align-items": "center", cursor: "pointer", "padding-top": "1.25rem", "padding-bottom": "1.25rem" } }, [
            copy("name", { ...caption, "flex-grow": "1", "font-size": "1.125rem" }, "item.name"), copy("summary", label, "item.summary"),
            { tag: "div", key: "cross", text: "+", decorative: true, attrs: { "data-blok-acc-icon": "" }, style: { base: { "font-size": "1.5rem", "line-height": "1" } } },
          ], { attrs: { "data-blok-acc-trigger": "" } }),
          box("panel", { base: { overflow: "hidden" } }, [copy("detail", { ...caption, "max-width": "44ch", "padding-bottom": "1.5rem" }, "item.detail")], { attrs: { "data-blok-acc-panel": "" } }),
        ], { attrs: { "data-blok-acc-item": "" } }),
      ], { repeat: "options", attrs: { "data-blok-accordion": "" } }), link(),
    ]),
    windowPlate("room", "room", "2 / 1", "1 / 1", "clip"),
  ]), "light", {}, { item: { "border-top-color": "line" } }),
};
