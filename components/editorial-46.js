import { heading, serifType } from "./_lib/editorial.js";
import { box, copy, folio, image, label, plate, rule, stack, text } from "./_lib/folio.js";
import { radius } from "./_lib/themes.js";

const pin = (key, top, left) => ({
  tag: "div", key, bind: key, attrs: { "data-blok-tab": "", "aria-label": `=${key}Title` }, style: { base: {
    position: "absolute", top, left, cursor: "pointer", ...radius("50%"), width: "2.75rem", height: "2.75rem", display: "flex",
    "align-items": "center", "justify-content": "center", "background-color": "token(accent)", color: "token(ink)", ...label,
  } },
});

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-46", prefix: "editorial46", category: "editorial",
  name: "Feature / Room key",
  description: "An annotated interior photograph with three keyed material notes in the margin.",
  props: {
    heading: text("Anatomy of a room"), hint: text("Select a letter on the photograph to read the material note."),
    room: image("1600210492486-724fe5c67fb0", "A living room with pale upholstery and a low table"),
    first: text("A"), second: text("B"), third: text("C"),
    firstTitle: text("Picture wall"), firstNote: text("A grid of fine oak frames brings twelve small studies together as a single piece."),
    secondTitle: text("Upholstery"), secondNote: text("A loose weave of flax and cotton, cut to slip off for washing."),
    thirdTitle: text("Floor covering"), thirdNote: text("An undyed wool rug marks the edge of the sitting area without a change in level."),
  },
  ...folio(box("component", {
    base: { display: "grid", "grid-template-columns": "1fr", "column-gap": "6%", "row-gap": "2rem", "align-items": "center" },
    lg: { "grid-template-columns": "1.8fr 1fr" },
  }, [
    box("figure", { base: { position: "relative" } }, [
      plate("room", "5 / 4"), pin("first", "16%", "36%"), pin("second", "55%", "70%"), pin("third", "83%", "22%"),
    ], { attrs: { "data-blok-reveal": "clip" } }),
    box("notes", { base: stack("1.75rem") }, [
      heading({ size: ["2.5rem", "3rem", "3.5rem"] }),
      copy("hint", { "max-width": "32ch" }),
      ...["first", "second", "third"].map((key) => box(`${key}-entry`, {
        base: { ...rule, display: "grid", "grid-template-columns": "2.5rem 1fr", "padding-top": "1rem" },
      }, [
        copy(`${key}-key`, label, key),
        box(`${key}-body`, { base: stack("0.375rem") }, [
          copy(`${key}-title`, serifType({ "font-size": "1.5rem" }), `${key}Title`), copy(`${key}-note`, {}, `${key}Note`),
        ]),
      ], { attrs: { "data-blok-tab-panel": "", "aria-live": "polite" } })),
    ]),
  ], { attrs: { "data-blok-tabs": "" } }), "light", {}, {
    "first-entry": { "border-top-color": "line" }, "second-entry": { "border-top-color": "line" }, "third-entry": { "border-top-color": "line" },
  }),
};
