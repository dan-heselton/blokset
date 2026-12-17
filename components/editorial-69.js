import { across, box, copy, folio, label, rule, stack, text } from "./_lib/folio.js";
import { caption, grid, title } from "./_lib/studies.js";
import { practice } from "./_lib/stories.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-69", prefix: "editorial69", category: "editorial", name: "Practice / Record in the margin",
  description: "A practice statement, two short footnotes and a ruled evidence column put a firm’s promise alongside its track record.",
  props: {
    heading: text("We take on fewer buildings so the same architect can stay until the keys change hands."),
    origin: text("The practice began above a joiner's yard. Our earliest briefs were small repairs: a roof, a stair, a shopfront that had lost its windows."),
    today: text("Today we work across housing and public space. Every commission still starts with a site walk and ends with a visit after the building has been lived in."),
    practice: practice("Practice note"), period: text("Record to December 2026"),
    record: { type: "list", fields: { value: "text", name: "text" }, default: [
      { value: "18", name: "Years in practice" }, { value: "64", name: "Buildings in use" },
      { value: "12", name: "Architects and makers" }, { value: "76%", name: "Work from returning clients" },
    ] },
  },
  ...folio(box("component", { base: stack("3rem") }, [
    box("running-head", { base: { ...across, "flex-wrap": "wrap", "row-gap": "0.5rem" } }, [copy("practice", label), copy("period", label)]),
    box("spread", grid("2.4fr 1fr", "8%"), [
      box("essay", { base: stack("3rem"), lg: { "row-gap": "5rem" } }, [
        title({ size: ["2rem", "2.75rem", "3.375rem"], extra: { "max-width": "28ch" } }),
        box("footnotes", { base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "1rem", "column-gap": "8%", "margin-left": "0" },
          md: { "grid-template-columns": "1fr 1fr" }, lg: { "margin-left": "14%" } }, [copy("origin", caption), copy("today", caption)]),
      ]),
      box("ledger", { base: stack("0") }, [
        box("entry", { base: { ...stack("0.5rem"), ...rule, "padding-top": "1.2rem", "padding-bottom": "1.2rem" } }, [
          copy("metric", label, "item.name"), { ...copy("value", { ...caption, "font-size": "2.25rem" }, "item.value"), attrs: { "data-blok-count": "" } },
        ]),
      ], { repeat: "record" }),
    ]),
  ]), "light", {}, { entry: { "border-top-color": "line" } }),
};
