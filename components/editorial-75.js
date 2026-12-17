import { heading } from "./_lib/editorial.js";
import { box, copy, folio, image, label, plate, stack, text } from "./_lib/folio.js";
import { caption, mark } from "./_lib/studies.js";
import { radius } from "./_lib/themes.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-75", prefix: "editorial75", category: "editorial", name: "Property / Address reel",
  description: "Three round architectural photographs scroll past a quiet buyer's brief, like addresses passing through a viewfinder.",
  props: {
    heading: text("The right address starts with the way you want to live."), note: text("We visit the street before the house. Where the sun falls, how the gate opens and what you hear at eight in the morning all belong in the brief."),
    credit: text("A note from the buying office"),
    gate: image("1487958449943-2429e8be8625", "Sculptural white facade seen from the street"),
    garden: image("1600585154340-be6161a56a0c", "Glazed house set behind a garden and mature tree"),
    room: image("1600607687920-4e2a09cf159d", "Pale interior with a stair and timber finishes"),
  },
  ...folio(box("component", { base: { display: "grid", "grid-template-columns": "1fr", "align-items": "center", "column-gap": "6%", "row-gap": "2rem" },
    md: { "grid-template-columns": "0.8fr 1.35fr" } }, [
    box("aperture", { base: { overflow: "hidden", display: "flex", "align-items": "center", "justify-content": "center", height: "17rem" }, md: { height: "34rem" } }, [
      box("reel", { base: { display: "flex", "flex-direction": "column", "align-items": "center", width: "70%", "max-width": "14rem" }, md: { width: "100%", "max-width": "none" } },
        ["gate", "garden", "room"].map(key => box(`${key}-mask`, { base: { width: "100%", "flex-shrink": "0", ...radius("50%"), overflow: "hidden" } }, [plate(key, "1 / 1")])),
        { attrs: { "data-blok-scroll": "vertical-reel" } }),
    ]),
    box("statement", { base: { position: "relative", ...stack("1.5rem"), "align-items": "center", "text-align": "center", "padding-top": "2rem", "padding-bottom": "2rem" } }, [
      mark("emboss", { position: "absolute", left: "22%", right: "22%", top: "0", bottom: "0", ...radius("48%"), "background-color": "token(surface-2)", opacity: "0.5" }),
      heading({ size: ["2.25rem", "3rem", "4rem"], extra: { position: "relative", "max-width": "18ch" } }),
      copy("note", { ...caption, position: "relative", "max-width": "42ch" }), copy("credit", { ...label, position: "relative" }),
    ]),
  ]), "light", {}, { emboss: { "background-color": "panel" } }),
};
