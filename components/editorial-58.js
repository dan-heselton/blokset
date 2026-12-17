import { box, copy, folio, label, photo, plate, stack, text } from "./_lib/folio.js";
import { caption, grid, title } from "./_lib/studies.js";
import { controls } from "./_lib/editions.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-58", prefix: "editorial58", category: "editorial", name: "Reuse / Salvage register",
  description: "An illustrated salvage register tracks an object's previous address, its condition and the room it now serves.",
  props: {
    heading: text("Kept on site"), intro: text("Three pieces stayed in Mara Bell’s Bath workshop throughout the refit. Each returned to use before the doors reopened."),
    items: { type: "list", fields: { image: "image", object: "text", source: "text", reuse: "text", ref: "text" }, default: [
      { ref: "8 / 014", object: "Counter stool", source: "Staff kitchen", reuse: "Reglued and oiled for the new drawing bench.", image: photo("1503602642458-232111445657", "A timber stool on four slender legs") },
      { ref: "8 / 021", object: "Velvet settee", source: "Front office", reuse: "New webbing under the original green upholstery.", image: photo("1555041469-a586c61ea9bc", "Green upholstered sofa") },
      { ref: "8 / 035", object: "Reading chair", source: "Upper landing", reuse: "Moved downstairs to the west window.", image: photo("1598300042247-d088f8ab3a91", "A single upholstered chair") },
    ] },
  },
  ...folio(box("component", grid("0.75fr 1.65fr", "6%", { "align-items": "center" }), [
    box("opening", { base: { ...stack("1.5rem"), "align-items": "flex-start" } }, [title({ extra: { "max-width": "8ch" } }), copy("intro", { "max-width": "29ch" }), controls("slider", "object", "03")]),
    box("viewport", { base: { overflow: "hidden", "min-width": "0" } }, [
      box("register", { base: { display: "flex", "column-gap": "1rem", "touch-action": "pan-y" } }, [
        box("record", { base: { ...stack("0.75rem"), width: "86%", "flex-shrink": "0" }, md: { width: "74%" } }, [
          plate("sample", "5 / 4", "1.6 / 1", "item.image"), copy("ref", label, "item.ref"),
          title({ tag: "h3", key: "object", bind: "item.object", size: ["1.75rem", "2.25rem"] }),
          copy("source", label, "item.source"), copy("reuse", caption, "item.reuse"),
        ], { attrs: { "data-blok-slider-card": "" } }),
      ], { repeat: "items", attrs: { "data-blok-slider-track": "" } }),
    ]),
  ], { attrs: { "data-blok-slider": "", "data-blok-slider-index": "" } }), "dark"),
};
