import { across, box, copy, folio, image, label, plate, stack, text } from "./_lib/folio.js";
import { caption } from "./_lib/studies.js";
import { house, houseTitle } from "./_lib/stories.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-57", prefix: "editorial57", category: "editorial", name: "Hero / Corner lot",
  description: "A project cover with a wide viewfinder for switching between the garden approach and the interior.",
  props: {
    heading: text(house.name), photo: image("1600585154340-be6161a56a0c", "A two-storey house opening onto a tree-lined garden", true),
    location: text(`Walled garden, ${house.place}`), credit: text("A house for two gardeners"), year: text(house.season),
    interior: image("1600210492493-0946911123ea", "Living room opening onto the garden"), outside: text("Approach"), inside: text("Inside"),
  },
  ...folio(box("component", { base: stack("0.875rem") }, [
    box("mast", { base: { ...across, "align-items": "end", "flex-wrap": "wrap", "row-gap": "1rem" } }, [
      box("identity", { base: stack("0.5rem") }, [copy("location", label), houseTitle({ tag: "h1" })]),
      box("views", { base: across }, ["outside", "inside"].map(key => ({
        ...copy(key, { ...caption, cursor: "pointer", "padding-top": "0.85rem", "padding-bottom": "0.85rem", "text-decoration": "underline", "text-underline-offset": "0.35em" }), attrs: { "data-blok-tab": "" },
      }))),
    ]),
    ...["photo", "interior"].map((key, i) => box(`${key}-frame`, { base: {} }, [plate(key, "4 / 5", "2.5 / 1")], { attrs: { "data-blok-tab-panel": "", ...(i ? { hidden: "" } : {}) } })),
    box("colophon", { base: across }, [copy("credit", caption), copy("year", caption)]),
  ], { attrs: { "data-blok-tabs": "" } })),
};
