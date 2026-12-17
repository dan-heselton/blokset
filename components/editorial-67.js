import { fill, heading, shade } from "./_lib/editorial.js";
import { controls } from "./_lib/editions.js";
import { across, box, copy, folio, image, label, stack, text } from "./_lib/folio.js";
import { caption } from "./_lib/studies.js";
import { pad } from "./_lib/themes.js";

const villas = [
  ["court", "Courtyard House", "2 guests / 1 bedroom", "Breakfast outside the kitchen door, an afternoon in the shade of the pear tree.", "1600210492493-0946911123ea", "Living room with full-height windows onto a garden"],
  ["ridge", "Ridge House", "4 guests / 2 bedrooms", "A long dining table under the beams and a west terrace for late suppers.", "1600607687920-4e2a09cf159d", "Light-filled interior with a stair and timber finishes"],
  ["orchard", "Orchard House", "6 guests / 3 bedrooms", "Three bedrooms open onto the old orchard, with a sheltered lawn for slow mornings.", "1600585154340-be6161a56a0c", "Two-storey garden house among trees"],
];

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-67", prefix: "editorial67", category: "editorial", name: "Stay / Descending villas",
  description: "A villa moves into the centre and opens downwards, revealing its capacity and description between two shorter neighbouring views.",
  props: {
    heading: text("Three houses on the estate"), intro: text("Choose a house to see how many it sleeps and where the day begins."),
    showLinks: { type: "boolean", default: false, description: "Enable after setting the three villa URLs." }, linkLabel: text("View house"),
    ...Object.fromEntries(villas.flatMap(([key, name, capacity, note, id, alt]) => [
      [key, image(id, alt)], [`${key}Title`, text(name)], [`${key}Capacity`, text(capacity)], [`${key}Note`, text(note)], [`${key}Href`, { type: "link", default: "#" }],
    ])),
  },
  ...folio(box("component", { base: stack("1.25rem") }, [
    box("intro", { base: { ...across, "flex-wrap": "wrap", "row-gap": "1rem" } }, [
      heading({ size: ["2.5rem", "3.5rem", "4rem"], extra: { "max-width": "14ch" } }), copy("summary", { ...caption, "max-width": "30ch" }, "intro"),
    ]),
    box("showcase", { base: { position: "relative" } }, [
    box("stage", { base: { position: "relative", overflow: "hidden", height: "27rem", "touch-action": "pan-y" }, md: { height: "32rem" } }, villas.map(([key], i) =>
      box(`${key}-frame`, { base: { position: "absolute", top: "0", left: ["8%", "93.5%", "-77.5%"][i], width: "84%", height: i ? "48%" : "100%", overflow: "hidden", "background-color": "token(ink)", color: "token(surface)" },
        md: { left: ["21%", "80.5%", "-38.5%"][i], width: "58%" } }, [
        fill(`${key}-photo`, key), shade(`${key}-shade`, "to bottom", "token(shade-clear) 30%, token(shade-strong)"),
        box(`${key}-caption`, { base: { position: "absolute", bottom: "0", left: "0", right: "0", ...pad("1.25rem"), ...stack("0.625rem"), visibility: i ? "hidden" : "visible" },
          md: { ...pad("2rem") } }, [
          heading({ tag: "h3", key: `${key}-title`, bind: `${key}Title`, size: ["1.875rem", "2.5rem"] }),
          copy(`${key}-capacity`, label, `${key}Capacity`), copy(`${key}-note`, { ...caption, "max-width": "40ch" }, `${key}Note`),
          { tag: "a", key: `${key}-link`, if: "showLinks", bind: "linkLabel", href: `${key}Href`, style: { base: { color: "inherit", "align-self": "flex-start" } } },
        ], { attrs: { "data-blok-drop-caption": "" } }),
      ], { attrs: { "data-blok-drop-slide": "" } }))),
    box("control-dock", { base: { position: "relative", top: "auto", right: "0", "padding-top": "0.625rem" }, lg: { position: "absolute", top: "48%" } }, [
      controls("drop-slider", "villa", "03"),
    ]),
    ]),
  ], { attrs: { "data-blok-drop-slider": "", "aria-label": "=heading", role: "region", "aria-roledescription": "carousel" } })),
};
