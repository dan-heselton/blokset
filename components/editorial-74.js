import { fill, shade } from "./_lib/editorial.js";
import { across, box, copy, folio, image, label, rule, stack, text } from "./_lib/folio.js";
import { caption, title } from "./_lib/studies.js";
import { pad, radius } from "./_lib/themes.js";

const models = [
  { key: "desk", name: "Monitor 01", price: "$480", headline: "For the listening desk.", note: "A two-way cabinet that keeps voices close without taking over the worktop.", driver: "100 mm woofer", input: "Line in", finish: "Graphite", weight: "3.2 kg", id: "1545454675-3531b543be5d", alt: "Black two-way monitor speaker standing on a desk" },
  { key: "pulse", name: "Prism 02", price: "$245", headline: "Take the colour outside.", note: "A portable cylinder with a light-diffusing grille and a battery for evenings on the terrace.", driver: "Dual full range", input: "Bluetooth", finish: "Prismatic mesh", weight: "920 g", id: "1589003077984-894e133dabab", alt: "Portable speaker with an iridescent grille on yellow" },
  { key: "roll", name: "Field 03", price: "$180", headline: "Sound for the long way.", note: "A fabric-wrapped portable that fits in the bottle pocket of a day bag.", driver: "45 mm full range", input: "Bluetooth", finish: "Woven charcoal", weight: "540 g", id: "1608043152269-423dbba4e7e1", alt: "Compact cylindrical speaker with a black woven grille" },
];
const fields = { driver: "Driver", input: "Connection", finish: "Finish", weight: "Weight" };

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-74", prefix: "editorial74", category: "editorial", name: "Product / Listening cabinet",
  description: "A three-model audio showroom changes the product portrait, price and specification card in one selection.",
  props: {
    heading: text("Loudspeaker collection"), selector: text("Choose a model"), linkLabel: text("View product"),
    showLinks: { type: "boolean", default: false, description: "Enable after setting each model's product URL." },
    ...Object.fromEntries(Object.entries(fields).map(([field, value]) => [`${field}Label`, text(value)])),
    ...Object.fromEntries(models.flatMap(({ key, id, alt, ...values }) => [
      [`${key}Photo`, image(id, alt)], [`${key}Url`, { type: "link", default: "#" }],
      ...Object.entries(values).map(([field, value]) => [`${key}_${field}`, text(value)]),
    ])),
  },
  ...folio(box("component", { base: { position: "relative", color: "token(surface)", "background-color": "token(ink)" } }, [
    box("selector", { base: { position: "relative", top: "auto", right: "auto", "z-index": "2", ...pad("1rem"), display: "flex", "align-items": "center", "flex-wrap": "wrap", "row-gap": "0.5rem", "column-gap": "0.5rem", "background-color": "token(shade-strong)" },
      md: { position: "absolute", top: "1rem", right: "1rem" } }, [
      { tag: "div", key: "selector-label", bind: "selector", style: { base: { ...label, width: "100%" }, lg: { width: "auto" } } },
      ...models.map(({ key }) => ({ tag: "div", key: `${key}-tab`, bind: `${key}_name`, attrs: { "data-blok-tab": "" },
        style: { base: { ...caption, ...pad({ top: "0.8rem", right: "0.9rem" }), cursor: "pointer", ...radius("999px"), "background-color": "token(surface)", color: "token(ink)" } } })),
    ]),
    ...models.map(({ key }, i) => box(`${key}-panel`, { base: {} }, [
      box(`${key}-scene`, { base: { position: "relative", display: "flex", "flex-direction": "column", "justify-content": "flex-end", "min-height": "0" },
        md: { "min-height": "36rem" } }, [
        box(`${key}-visual`, { base: { position: "relative", height: "18rem", width: "100%", top: "0", left: "0" }, md: { position: "absolute", height: "100%" } }, [
          fill(`${key}-photo`, `${key}Photo`, { "object-position": "center 48%" }),
          shade(`${key}-tone`, "to top", "token(shade-strong), token(shade-clear) 55%, token(shade-mid)"),
        ]),
        box(`${key}-lower`, { base: { position: "relative", display: "grid", "grid-template-columns": "1fr", "column-gap": "3%", "row-gap": "1rem", "align-items": "end", ...pad("1.25rem") },
          md: { "grid-template-columns": "1.15fr 1fr", ...pad("2rem") } }, [
          box(`${key}-lead`, { base: stack("0.625rem") }, [
            copy(`${key}-collection`, label, "heading"), title({ key: `${key}-headline`, bind: `${key}_headline`, size: ["2.25rem", "3rem", "4rem"], extra: { "max-width": "13ch" } }),
          ]),
          box(`${key}-card`, { base: { ...stack("1.25rem"), ...pad("1.25rem"), "background-color": "token(shade-strong)", ...radius("0.5rem") } }, [
            box(`${key}-price-row`, { base: across }, [
              title({ key: `${key}-name`, bind: `${key}_name`, tag: "h3", size: ["1.5rem", "1.875rem"] }), copy(`${key}-price`, caption, `${key}_price`),
            ]), copy(`${key}-note`, { ...caption, "max-width": "44ch" }, `${key}_note`),
            box(`${key}-specs`, { base: { display: "grid", "grid-template-columns": "1fr 1fr", "row-gap": "1rem", "column-gap": "1rem" } }, Object.keys(fields).map(field =>
              box(`${key}-${field}-pair`, { base: { ...stack("0.35rem"), ...rule, "border-top-color": "token(line-inverse)", "padding-top": "0.625rem" } }, [
                copy(`${key}-${field}-label`, label, `${field}Label`), copy(`${key}-${field}`, caption, `${key}_${field}`),
              ]))),
            { tag: "a", key: `${key}-link`, if: "showLinks", bind: "linkLabel", href: `${key}Url`, style: { base: { color: "inherit", "text-underline-offset": "0.25em" } } },
          ]),
        ]),
      ]),
    ], { attrs: { "data-blok-tab-panel": "", ...(i ? { hidden: "" } : {}) } })),
  ], { attrs: { "data-blok-tabs": "", role: "region", "aria-label": "=heading" } }), "dark"),
};
