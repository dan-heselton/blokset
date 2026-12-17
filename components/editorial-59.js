import { across, box, copy, folio, image, label, plate, stack, text } from "./_lib/folio.js";
import { caption, grid, mark, title } from "./_lib/studies.js";
import { border, pad, radius } from "./_lib/themes.js";

const phases = ["morning", "noon", "evening"];

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-59", prefix: "editorial59", category: "editorial", name: "Daylight / Solar arc",
  description: "Choose a time of day to trace the sun across a room section and read how each exposure shapes its use.",
  props: {
    heading: text("Borrowed daylight"), room: image("1600210492493-0946911123ea", "Daylight entering a sitting room through tall windows"),
    morning: text("Sunrise"), noon: text("Solar noon"), evening: text("Sunset"),
    morningNote: text("East / Low light reaches the breakfast table before the rest of the room warms up."),
    noonNote: text("South / The deep reveal shades the seat while the high window lights the ceiling."),
    eveningNote: text("West / Side light reaches the reading corner. A linen blind takes the glare off the page."),
    note: text("Follow the light from the breakfast table to the reading chair. Choose a time to explore the room."),
  },
  ...folio(box("component", grid("1.65fr 1fr", "6%", { "align-items": "center" }), [
    plate("room", "3 / 2", "1.15 / 1"),
    box("instrument", { base: stack("1.25rem") }, [
    title({ extra: { "max-width": "10ch" } }), copy("note", { ...caption, "max-width": "34ch" }),
    box("sky", { base: { position: "relative", overflow: "hidden", height: "6rem" }, md: { height: "8rem" } }, [
      mark("arc", { position: "absolute", left: "10%", top: "24%", width: "80%", height: "152%", ...border("token(surface-muted)"), ...radius("50%") }),
      { ...mark("sun", { position: "absolute", left: "50%", top: "24%", width: "1rem", height: "1rem", transform: "translate(-50%, -50%)", ...radius("50%"), "background-color": "token(accent)" }), attrs: { "data-blok-sun": "" } },
    ]),
    box("horizon", { base: across }, phases.map(key => ({
      tag: "div", key, bind: key, attrs: { "data-blok-tab": "" },
      style: { base: { ...label, ...pad({ top: "0.875rem", right: "0.375rem" }), cursor: "pointer", "text-decoration": "underline", "text-underline-offset": "0.3em" } },
    }))),
    box("observation", { base: { "min-height": "4.5rem" } }, phases.map(key => ({
      ...copy(`${key}-note`, { ...caption, "max-width": "42ch" }, `${key}Note`), attrs: { "data-blok-tab-panel": "", ...(key === "noon" ? {} : { hidden: "" }) },
    })), { attrs: { "aria-live": "polite" } }),
    ]),
  ], { attrs: { "data-blok-tabs": "" } }), "dark", {}, { arc: Object.fromEntries(["top", "right", "bottom", "left"].map(side => [`border-${side}-color`, "muted"])), sun: { "background-color": "glyph" } }),
};
