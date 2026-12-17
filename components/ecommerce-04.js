import { across, box, copy, folio, image, label, plate, stack, text } from "./_lib/folio.js";
import { imprint, panel, productLink, shopLinks, shopTitle } from "./_lib/shop.js";
import { caption, grid } from "./_lib/studies.js";
import { radius } from "./_lib/themes.js";

const look = [
  ["chair", "Reading chair", "£620", "Ochre wool over a beech frame. The low arms leave space for an open book.", "41%", "65%"],
  ["light", "Reach lamp", "£260", "A fine brass arm brings a pool of light over the shoulder of the chair.", "26%", "26%"],
  ["print", "Arc print", "£85", "An unframed study in charcoal and ink, printed on cotton rag paper.", "57%", "29%"],
];

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "ecommerce-04", prefix: "ecommerce4", category: "product", name: "Product / Shop the room",
  description: "Numbered points in a furnished room reveal the individual pieces, prices and optional store links.",
  props: {
    heading: text("The reading corner"), edition: imprint("Room 02"), hint: text("Select a number to see the piece."),
    room: image("1586023492125-27b2c045efd7", "Ochre armchair, brass floor lamp and framed art in a reading corner"), ...shopLinks,
    ...Object.fromEntries(look.flatMap(([key, name, price, detail]) => [[key, text(name)], [`${key}Price`, text(price)], [`${key}Detail`, text(detail)], [`${key}Url`, { type: "link", default: "#" }]])),
  },
  ...folio(box("component", grid("1.8fr 1fr", "6%", { "align-items": "center" }), [
    box("scene", { base: { position: "relative" } }, [
      plate("room", "3 / 2"),
      ...look.map(([key, , , , left, top], i) => ({
        tag: "div", key: `${key}-pin`, text: `0${i + 1}`, attrs: { "data-blok-tab": "", "aria-label": `=${key}` },
        style: { base: { ...label, position: "absolute", left, top, transform: "translate(-50%, -50%)", display: "flex", "align-items": "center", "justify-content": "center",
          cursor: "pointer", width: "2.75rem", height: "2.75rem", ...radius("50%"), color: "token(ink)", "background-color": "token(surface)" } },
      })),
    ]),
    box("directory", { base: stack("1.25rem") }, [
      copy("edition", label), shopTitle(), copy("hint", caption),
      box("details", { base: { "min-height": "10rem", "padding-top": "1rem" } }, look.map(([key], i) => panel(key, i, [
        box(`${key}-heading`, { base: across }, [
          shopTitle({ key: `${key}-name`, tag: "h3", bind: key, size: ["1.625rem", "2rem"] }), copy(`${key}-price`, label, `${key}Price`),
        ]), copy(`${key}-detail`, { ...caption, "max-width": "34ch" }, `${key}Detail`), productLink(`${key}-link`, `${key}Url`),
      ])), { attrs: { "aria-live": "polite" } }),
    ]),
  ], { attrs: { "data-blok-tabs": "" } }), "dark"),
};
