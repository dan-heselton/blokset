import { across, box, copy, folio, label, plate, rule, stack, text } from "./_lib/folio.js";
import { choice, imprint, panel, pieces, shopTitle } from "./_lib/shop.js";
import { caption, grid, mark } from "./_lib/studies.js";

const dimensions = [
  ["width", "Overall width", "49 cm", "19.3 in"], ["depth", "Depth", "53 cm", "20.9 in"],
  ["seat", "Seat height", "46 cm", "18.1 in"], ["back", "Back height", "81 cm", "31.9 in"],
];
const units = ["metric", "imperial"];

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "ecommerce-05", prefix: "ecommerce5", category: "specs", name: "Specs / Will it fit?",
  description: "A chair fitting sheet switches between centimetres and inches with a table clearance check.",
  props: {
    heading: text("Will it fit?"), edition: imprint(pieces.chair.name), photo: { type: "image", default: pieces.chair.image },
    metric: text("Centimetres"), imperial: text("Inches"),
    metricTip: text("For knee room, allow 25–30 cm between the seat and the underside of your table."),
    imperialTip: text("For knee room, allow 10–12 inches between the seat and the underside of your table."),
    ...Object.fromEntries(dimensions.flatMap(([key, name, cm, inches]) => [[key, text(name)], [`metric_${key}`, text(cm)], [`imperial_${key}`, text(inches)]])),
  },
  ...folio(box("component", grid("1fr 1.3fr", "9%", { "align-items": "center" }), [
    box("measure", { base: stack("1.25rem") }, [
      copy("edition", label), shopTitle(),
      box("units", { base: { display: "flex", "column-gap": "1.75rem" } }, units.map(key => choice(key, key, { "data-blok-tab": "" }))),
      box("values", { base: {} }, units.map((unit, i) => panel(unit, i, [
        ...dimensions.map(([key]) => box(`${unit}-${key}`, { base: { ...across, ...rule, "padding-top": "0.75rem" } }, [
          copy(`${unit}-${key}-label`, caption, key), copy(`${unit}-${key}-value`, label, `${unit}_${key}`),
        ])), copy(`${unit}-tip`, { ...caption, "max-width": "38ch", "padding-top": "1rem" }, `${unit}Tip`),
      ])), { attrs: { "aria-live": "polite" } }),
    ]),
    box("drawing", { base: stack("0.75rem") }, [
      plate("photo", "5 / 4", "1.15 / 1"),
      box("scale", { base: { display: "flex", "justify-content": "space-between" } },
        Array.from({ length: 41 }, (_, i) => mark(`tick-${i}`, { width: "1px", height: i % 10 ? "0.4rem" : "1rem", "background-color": "token(ink)" })), { decorative: true }),
    ]),
  ], { attrs: { "data-blok-tabs": "" } }), "light", {}, Object.fromEntries(units.flatMap(unit => dimensions.map(([key]) => [`${unit}-${key}`, { "border-top-color": "line" }])))),
};
