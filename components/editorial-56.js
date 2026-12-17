import { displayType, heading } from "./_lib/editorial.js";
import { across, box, copy, folio, image, label, plate, rule, stack, text } from "./_lib/folio.js";
import { windowPlate } from "./_lib/spreads.js";
import { grid } from "./_lib/studies.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-56", prefix: "editorial56", category: "editorial",
  name: "Studio / Maker’s imprint",
  description: "An interview pairs the designer's words with a dark photographic spread of the maker and her work.",
  props: {
    heading: text("Mara Bell"), discipline: text("Furniture designer"), location: text("Bath, England"),
    portrait: image("1438761681033-6461ffad8d80", "Portrait of the featured designer outdoors"),
    quote: text("I keep the first stool from every run. Turn it over and you can see every decision we changed."),
    object: image("1503602642458-232111445657", "Pale timber stool on a blue studio background"),
    objectCaption: text("Study for a counter stool, ash"),
  },
  ...folio(box("component", { base: stack("1.25rem") }, [
    box("folio-line", { base: { ...across, ...rule, "padding-top": "0.75rem" } }, [
      copy("discipline", label), copy("location", label),
    ]),
    box("spread", grid("1fr 1.4fr", "8%", { "align-items": "center" }), [
      box("voice", { base: stack("2rem") }, [
        heading({ size: ["2.5rem", "3rem", "4rem"] }),
        copy("quote", displayType({ "font-size": "clamp(1.5rem, 3vw, 3rem)", "line-height": "1.14", "max-width": "20ch" })),
      ]),
      box("plates", { base: { display: "grid", "grid-template-columns": "2fr 1fr", "align-items": "end", "column-gap": "0.75rem" } }, [
        windowPlate("portrait", "portrait", "3 / 4", null, "clip"),
        box("work-study", { base: stack("0.75rem") }, [plate("object", "3 / 4"), copy("object-caption", label, "objectCaption")]),
      ]),
    ]),
  ]), "dark", {}, { "folio-line": { "border-top-color": "line" } }),
};
