import { box, copy, folio, image, label, plate, stack, text } from "./_lib/folio.js";
import { caption, grid, mark, title } from "./_lib/studies.js";

// One period of a quadratic-residue diffuser, shown in section.
const depths = [0, 1, 4, 2, 2, 4, 1];
const wells = [...depths, ...depths, ...depths].map((depth, i) => ({ ...mark(`well-${i}`, {
  "flex-grow": "1", height: `${(5 - depth) * 20}%`, "background-color": "token(surface)",
}), attrs: { "data-blok-meter": "" } }));

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-62", prefix: "editorial62", category: "editorial", name: "Acoustics / Listening wall",
  description: "Below a listening-room photograph, equalizer bars rise on scroll and settle into the cross-section of a timber sound diffuser.",
  props: {
    heading: text("A wall for listening"), room: image("1618221195710-dd6b41faaea6", "Warmly lit lounge with upholstered seating"),
    subtitle: text("Music room, lower ground"), caption: text("Diffuser section / seven wells per period"),
    note: text("Behind the listening chair, the timber face is not flat. Wells of different depths scatter reflections back into the room."),
  },
  ...folio(box("component", { base: stack("2rem") }, [
    box("top", grid("1.15fr 1fr", "6%", { "align-items": "center" }), [
      box("intro", { base: stack("1rem") }, [title({ extra: { "max-width": "10ch" } }), copy("subtitle", label)]),
      plate("room", "2 / 1", "2.5 / 1"),
    ]),
    box("diffuser", { base: { display: "flex", "align-items": "flex-end", "column-gap": "2px", height: "5rem" }, md: { height: "8rem" } }, wells, { decorative: true, attrs: { "data-blok-meters": "equalizer" } }),
    box("foot", grid("1.4fr 1fr", "5%"), [copy("caption", label), copy("note", caption)]),
  ]), "dark", {}, Object.fromEntries(wells.map(well => [well.key, { "background-color": "fg" }]))),
};
