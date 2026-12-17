import { controls } from "./_lib/editions.js";
import { box, copy, folio, label, photo, plate, stack, text } from "./_lib/folio.js";
import { caption, grid, title } from "./_lib/studies.js";
import { practice, practiceHead } from "./_lib/stories.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-68", prefix: "editorial68", category: "editorial", name: "Team / Field office",
  description: "A fixed introduction and a moving portrait rail introduce the people responsible for each part of a project.",
  props: {
    chapter: practice("People"), heading: text("The field office"), note: text("From the first survey to the last site visit, these are the people you’ll work with."),
    people: { type: "list", fields: { name: "text", job: "text", bio: "text", portrait: "image" }, default: [
      { name: "Eli Porter", job: "Project architect", bio: "Eli draws the first plan and stays with it through every site decision.", portrait: photo("1500648767791-00dcc994a43e", "Portrait of the project architect") },
      { name: "Nina Dale", job: "Materials lead", bio: "Nina tests samples with makers and keeps the finish schedule in step with the budget.", portrait: photo("1438761681033-6461ffad8d80", "Portrait of the materials lead") },
      { name: "Theo Ames", job: "Site coordinator", bio: "Theo works alongside the trades and brings the week's questions back to the drawing table.", portrait: photo("1507003211169-0a1dd7228f2d", "Portrait of the site coordinator") },
    ] },
  },
  ...folio(box("component", grid("1fr 1.65fr", "7%", { "align-items": "center" }), [
    box("desk", { base: { ...stack("1.25rem"), "align-items": "flex-start" } }, [practiceHead(), copy("note", { ...caption, "max-width": "34ch" }), controls("slider", "profile", "03")]),
    box("viewport", { base: { overflow: "hidden", "min-width": "0" } }, [
      box("track", { base: { display: "flex", "column-gap": "1rem", "touch-action": "pan-y" } }, [
        box("person", { base: { ...stack("0.875rem"), width: "82%", "flex-shrink": "0", "border-left-width": "1px", "border-left-style": "solid", "border-left-color": "token(line-inverse)", "padding-left": "1rem" }, md: { width: "64%" } }, [
          plate("portrait", "1 / 1", null, "item.portrait"),
          title({ key: "name", bind: "item.name", tag: "h3", size: ["1.625rem", "2rem"] }),
          copy("bio", caption, "item.bio"), copy("job", { ...label, "margin-top": "auto", "padding-top": "1.5rem" }, "item.job"),
        ], { attrs: { "data-blok-slider-card": "" } }),
      ], { repeat: "people", attrs: { "data-blok-slider-track": "" } }),
    ]),
  ], { attrs: { "data-blok-slider": "", "data-blok-slider-index": "" } }), "dark", {}, { person: { "border-left-color": "line" } }),
};
