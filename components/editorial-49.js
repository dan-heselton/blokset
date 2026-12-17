import { displayType } from "./_lib/editorial.js";
import { across, box, copy, folio, image, plate, stack, text } from "./_lib/folio.js";
import { house, houseTitle } from "./_lib/stories.js";

const caption = displayType({ "font-size": "0.875rem", "line-height": "1.35", "letter-spacing": "0" });

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-49", prefix: "editorial49", category: "editorial",
  name: "Residence / Approach and arrival",
  description: "An exterior and an interior occupy opposite ends of a spread, with a walk through the house set between them.",
  props: {
    heading: text("From street to table"), location: text(`${house.name}, ${house.place}`),
    exterior: image("1600585154340-be6161a56a0c", "A two-storey house opening onto a tree-lined lawn"),
    interior: image("1600210492493-0946911123ea", "A sunlit living space furnished in wood and pale upholstery"),
    approach: text("The approach"), arrival: text("The living room"),
    passage: text("From the gate, the house looks almost closed. A turn past the beech tree brings the garden and the length of the living room into view."),
  },
  motion: { enter: { preset: "fade-up", targets: ["outside", "threshold"], stagger: 0.08 } },
  ...folio(box("component", { base: stack("2rem") }, [
    box("header", { base: { ...across, "row-gap": "0.75rem", "flex-wrap": "wrap" } }, [
      houseTitle(), copy("location", caption),
    ]),
    box("route", { base: { display: "grid", "grid-template-columns": "1fr", "align-items": "start", "column-gap": "2%", "row-gap": "1.75rem" },
      md: { "grid-template-columns": "1.8fr 0.75fr 1fr" } }, [
      box("outside", { base: stack("0.625rem") }, [plate("exterior", "6 / 5", "1 / 1"), copy("approach", caption)]),
      box("threshold", { base: { ...stack("1rem"), "align-self": "center", width: "75%", "margin-left": "auto" },
        md: { width: "100%" } }, [
        { tag: "div", key: "line", decorative: true, style: { base: { width: "3rem", height: "1px", "background-color": "token(ink)" } } },
        copy("passage", { ...caption, "max-width": "22ch", "line-height": "1.5" }),
      ]),
      box("inside", { base: { ...stack("0.625rem"), width: "75%", "margin-left": "auto", "padding-top": "0" },
        md: { width: "100%", "padding-top": "9rem" } }, [
        plate("interior", "4 / 5"), copy("arrival", caption),
      ]),
    ]),
  ]), "light", {}, { line: { "background-color": "fg" } }),
};
