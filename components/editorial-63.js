import { action, across, box, copy, folio, image, label, link, stack, text } from "./_lib/folio.js";
import { caption, grid, title } from "./_lib/studies.js";
import { windowPlate } from "./_lib/spreads.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-63", prefix: "editorial63", category: "editorial", name: "Residency / Open interval",
  description: "A residency brief opens onto a panoramic workroom, with the intake dates and deadline on a single application line.",
  props: {
    heading: text("A desk by the sea"), intake: text("Visiting architect residency"), start: text("Sep"), end: text("Nov"), year: text("2027"),
    studio: image("1497366754035-f200968a6e72", "A shared studio with large windows and worktables"),
    terms: text("Eight weeks in a shared studio on the Kent coast. Bring a question about the built shoreline; leave a drawing for the public archive."),
    deadline: text("Applications close 14 May"), ...action("Request the residency brief"),
  },
  ...folio(box("component", { base: stack("2.25rem") }, [
    box("head", grid("0.8fr 2fr", "4%"), [copy("intake", label), box("brief", { base: stack("1rem") }, [title(), copy("terms", { "max-width": "43ch" })])]),
    windowPlate("studio", "studio", "4 / 3", "3.3 / 1"),
    box("application", { base: { ...across, "align-items": "center", "flex-wrap": "wrap", "row-gap": "1rem" } }, [
      box("dates", { base: across }, [copy("start", caption), { tag: "div", key: "dash", text: "—" }, copy("end", caption), copy("year", label)]),
      copy("deadline", label), link(),
    ]),
  ])),
};
