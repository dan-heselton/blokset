import { heading, displayType } from "./_lib/editorial.js";
import { across, action, box, copy, folio, image, italic, label, link, rule, stack, text } from "./_lib/folio.js";
import { windowPlate } from "./_lib/spreads.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-52", prefix: "editorial52", category: "editorial",
  name: "Details / Day programme",
  description: "A workshop contact sheet pairs the date and workbench portrait with a ruled running order.",
  props: {
    heading: text("Open workshop"), day: text("18"), month: text("Saturday, September 2027"),
    photo: image("1452860606245-08befc0ff44b", "Scissors, cutting tools and tape on a worktable"),
    events: { type: "list", fields: { time: "text", title: "text", location: "text" }, default: [
      { time: "10:00", title: "Choosing a cloth", location: "Fabric store" },
      { time: "11:30", title: "Cut a paper pattern", location: "Cutting room" },
      { time: "13:00", title: "Lunch at the long table", location: "Courtyard" },
      { time: "14:30", title: "Visible mending", location: "Sewing room" },
    ] }, ...action("Reserve a place"),
  },
  ...folio(box("component", { base: stack("2rem") }, [
    box("header", { base: { ...across, "flex-wrap": "wrap", "row-gap": "1rem" } }, [
      heading({ size: ["2.625rem", "4.5rem", "5.5rem"] }), link(italic),
    ]),
    box("programme", { base: { display: "grid", "grid-template-columns": "1fr", "column-gap": "7%", "row-gap": "2rem", "align-items": "end" }, md: { "grid-template-columns": "1fr 1.25fr" } }, [
      box("calendar", { base: stack("1rem") }, [
        windowPlate("photo", "photo", "2 / 1", "4 / 3", "clip"),
        box("dateline", { base: across }, [heading({ tag: "p", key: "day", bind: "day", type: displayType, size: ["2.5rem", "3rem"] }), copy("month", label)]),
      ]),
      box("schedule", { base: stack("1.5rem") }, [
        box("event", { base: { display: "grid", "grid-template-columns": "4rem 1fr", ...rule, "padding-top": "1.25rem", "align-items": "baseline", "row-gap": "0.5rem" },
          lg: { "grid-template-columns": "6rem 1fr auto" } }, [
          copy("time", label, "item.time"),
          heading({ tag: "h3", key: "title", bind: "item.title", size: ["1.5rem", "1.75rem", "2rem"] }),
          { tag: "p", key: "location", bind: "item.location", style: { base: { ...italic, "font-size": "1.125rem", "grid-column-start": "2" }, lg: { "grid-column-start": "3" } } },
        ]),
      ], { repeat: "events" }),
    ]),
  ]), "light", {}, { event: { "border-top-color": "line" } }),
};
