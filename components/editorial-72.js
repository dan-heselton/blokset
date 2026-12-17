import { serifType } from "./_lib/editorial.js";
import { box, copy, folio, label, stack, text } from "./_lib/folio.js";
import { caption, mark, title } from "./_lib/studies.js";
import { inset0, pad } from "./_lib/themes.js";

const names = ["Kite Office", "Parallel", "Moss House", "Atelier Six", "North Mill", "Rook", "Ledger", "Low Tide"];

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-72", prefix: "editorial72", category: "editorial", name: "Research / Colour register",
  description: "A slowly shifting colour field introduces a research practice above a ruled register of client wordmarks.",
  props: {
    heading: text("What makes a name stick?"), introduction: text("We visit shop floors, read the packaging and listen at the counter. Our research follows the small decisions that make people ask for a brand by name."),
    register: text("Selected research partners"), ...Object.fromEntries(names.map((value, i) => [`studio${i}`, text(value)])),
  },
  ...folio(box("component", { base: stack("0") }, [
    box("field", { base: { position: "relative", overflow: "hidden", display: "flex", "align-items": "center", "min-height": "23rem", ...pad("1.5rem"), color: "token(surface)", "background-color": "token(ink)" }, md: { ...pad("4rem"), "min-height": "29rem" } }, [
      { ...mark("pigment", { ...inset0, top: "-18%", bottom: "-18%", "background-image": "linear-gradient(118deg, token(register-sage), token(register-clay) 52%, token(ink) 93%)" }), attrs: { "data-blok-depth": "-0.22" } },
      mark("veil", { ...inset0, "background-color": "token(overlay-subtle)" }),
      box("brief", { base: { ...stack("1rem"), position: "relative" } }, [
        title({ size: ["2.75rem", "4rem", "5.25rem"], extra: { "max-width": "11ch" } }), copy("introduction", { "max-width": "40ch" }),
      ]),
    ]),
    box("register", { base: { display: "grid", "grid-template-columns": "repeat(2, minmax(0, 1fr))", "column-gap": "1px", "row-gap": "1px", "background-color": "token(line-inverse)" },
      md: { "grid-template-columns": "repeat(5, minmax(0, 1fr))" } },
    [...names.keys()].flatMap(i => {
      const cell = (key, child, span) => box(key, { base: { display: "flex", "align-items": "center", "justify-content": "center", ...pad("0.75rem"), "min-height": "4.25rem", "text-align": "center", "grid-column-end": span, "background-color": "token(ink)" } }, [child]);
      const word = cell(`cell-${i}`, copy(`word-${i}`, i % 2 ? serifType({ "font-size": "1.4rem", "font-style": "italic" }) : { ...caption, "letter-spacing": "0.09em", "text-transform": "uppercase" }, `studio${i}`), "auto");
      return i === 2 ? [cell("legend", copy("register-label", label, "register"), "span 2"), word] : [word];
    })),
  ]), "dark", {}, { register: { "background-color": "line" }, legend: { "background-color": "bg" }, ...Object.fromEntries(names.map((_, i) => [`cell-${i}`, { "background-color": "bg" }])) }),
};
