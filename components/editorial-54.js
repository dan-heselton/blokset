import { displayType, fill, heading } from "./_lib/editorial.js";
import { across, box, copy, image, label, stack, text } from "./_lib/folio.js";
import { border, pad, themeBase, themeVariant } from "./_lib/themes.js";

const palette = { section: { "background-color": "bg", color: "fg" } };
const paper = { "background-color": "token(surface)", color: "token(ink)" };
// A schematic plan: openings in the party walls connect the three spaces.
const wall = (key, left, top, height) => ({
  tag: "div", key, decorative: true, style: { base: {
    position: "absolute", top, left, width: "2px", height, "background-color": "token(ink)",
  } },
});

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-54", prefix: "editorial54", category: "editorial",
  name: "Project / Plan and perspective",
  description: "A room photograph opens onto an architect’s drawing margin with a three-room schematic and project notes.",
  props: {
    heading: text("The garden floor"), place: text("Linden House, Antwerp"),
    room: image("1600607687920-4e2a09cf159d", "Open living space with pale walls and warm timber finishes"),
    drawing: text("Ground floor"), scale: text("Schematic / not to scale"),
    entry: text("Entry"), living: text("Living"), garden: text("Garden"),
    note: text("Two doorways share an axis. From the front step you can see through the living room to the garden wall."),
    credit: text("Renovation, 118 m²"),
  },
  variants: { theme: themeVariant({ default: "dark", map: palette }) },
  tree: { role: "section", style: { base: themeBase("dark", palette.section) }, children: [
    { role: "gutter", children: [{ role: "container", size: "large", children: [
      box("masthead", { base: { ...stack("1.25rem"), ...pad({ top: "3rem", right: "0" }), "max-width": "52rem" } }, [
        copy("place", label), heading({ type: displayType, size: ["2.75rem", "4.5rem", "5rem"] }), copy("note", { "max-width": "45ch" }),
      ]),
      box("perspective", { base: { position: "relative", overflow: "hidden", "min-height": "23rem" }, md: { "min-height": "34rem" } }, [
        { ...fill("room", "room"), attrs: { "data-blok-scroll": "zoom", "data-blok-subtle": "" } },
      ]),
      box("margin", { base: { display: "grid", position: "relative", "grid-template-columns": "1fr", "row-gap": "1.5rem", "column-gap": "6%",
        "align-items": "end", "padding-bottom": "2rem", "margin-top": "-2.5rem" }, md: { "grid-template-columns": "1fr 1.5fr", "margin-top": "-6rem" } }, [
        box("sheet", { base: { ...paper, ...pad("1.5rem"), ...stack("1.5rem") }, md: { ...pad("2rem") } }, [
          copy("drawing", displayType({ "font-size": "1.5rem" })),
          box("plan", { base: { position: "relative", display: "grid", "grid-template-columns": "1fr 2fr 1fr",
            "align-items": "center", "text-align": "center", "min-height": "6rem", ...border("token(ink)", "2px") } }, [
            wall("entry-wall", "25%", "0", "65%"), wall("garden-wall", "75%", "0", "65%"),
            ...["entry", "living", "garden"].map(key => copy(key, { ...label, "font-size": "0.625rem" })),
          ]), copy("scale", label),
        ], { attrs: { "data-blok-reveal": "clip", "data-blok-subtle": "" } }),
        box("notes", { base: { ...stack("1rem"), "padding-top": "0" }, md: { "padding-top": "9rem" } }, [
          box("footer", { base: across }, [copy("credit", label)]),
        ]),
      ]),
    ] }] },
  ] },
};
