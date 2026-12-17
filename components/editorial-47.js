import { heading, displayType } from "./_lib/editorial.js";
import { across, action, box, copy, folio, image, italic, label, link, plate, rule, stack, text } from "./_lib/folio.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-47", prefix: "editorial47", category: "editorial",
  name: "Product / Workshop drawing",
  description: "A featured object flanked by its maker’s note and specifications, with dimension lines along the photograph.",
  props: {
    heading: text("Counter stool"), price: text("£185"), maker: text("Mara Bell / Bath"),
    description: text("A perch for the kitchen counter. The footrests sit at two heights so you can turn the stool to suit."),
    object: image("1503602642458-232111445657", "Wooden stool against a pale blue wall"),
    width: text("32 cm"), height: text("72 cm"),
    specs: { type: "list", fields: { name: "text", value: "text" }, default: [
      { name: "Timber", value: "Ash" }, { name: "Finish", value: "Clear oil" }, { name: "Weight", value: "2.6 kg" },
    ] },
    ...action("Order from the workshop"),
  },
  motion: { enter: { preset: "fade-up", targets: ["intro", "drawing"], stagger: 0.06 } },
  ...folio(box("component", {
    base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "2.5rem", "column-gap": "5%", "align-items": "center" },
    lg: { "grid-template-columns": "1fr 1.7fr 1fr" },
  }, [
    box("intro", { base: stack("1.25rem") }, [
      heading({ size: ["3.5rem", "4rem", "5rem"] }), copy("maker", italic), copy("description"),
    ]),
    box("drawing", { base: { display: "grid", "grid-template-columns": "1fr 2rem", "column-gap": "0.75rem", "row-gap": "0.75rem" } }, [
      plate("object", "4 / 5"),
      box("measure", { base: { display: "flex", "align-items": "center", "justify-content": "center", "border-left-width": "1px", "border-left-color": "token(line)", "border-left-style": "solid" } }, [
        copy("height", { ...label, transform: "rotate(90deg)", "white-space": "nowrap" }),
      ]),
      copy("width", { ...label, ...rule, "padding-top": "0.5rem", "text-align": "center" }),
    ]),
    box("order", { base: stack("1.75rem") }, [
      box("specs", { base: stack("0.875rem") }, [
        box("spec", { base: { ...across, ...rule, "padding-top": "0.875rem" } }, [
          copy("name", label, "item.name"), copy("value", {}, "item.value"),
        ]),
      ], { repeat: "specs" }),
      copy("price", displayType({ "font-size": "2.5rem" })), link(),
    ]),
  ]), "light", {}, {
    measure: { "border-left-color": "line" }, width: { "border-top-color": "line" }, spec: { "border-top-color": "line" },
  }),
};
