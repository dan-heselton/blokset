import { capsType, heading } from "./_lib/editorial.js";
import { across, action, box, copy, folio, image, italic, label, link, rule, stack, text } from "./_lib/folio.js";
import { windowPlate } from "./_lib/spreads.js";
import { grid } from "./_lib/studies.js";
import { exhibition } from "./_lib/stories.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-55", prefix: "editorial55", category: "editorial",
  name: "Visit / Gallery address",
  description: "A street portrait and signed invitation sit above a practical strip of directions and opening hours.",
  props: {
    heading: text("Visit the gallery"), invitation: text(`${exhibition.title} runs from ${exhibition.dates}. Follow the gravel path through the courtyard to the yellow door.`),
    signature: text("Mara & Jules"), building: image("1487958449943-2429e8be8625", "Angular white building against a blue sky"),
    venue: text(exhibition.venue), address: text("14 Mill Lane, Margate, Kent"),
    hours: { type: "list", fields: { days: "text", time: "text" }, default: [
      { days: "Wed – Fri", time: "11 am – 6 pm" }, { days: "Sat – Sun", time: "10 am – 5 pm" }, { days: "Mon – Tue", time: "Closed" },
    ] }, ...action("See Margate on the map", "https://www.openstreetmap.org/search?query=Margate%2C%20Kent"),
  },
  ...folio(box("component", { base: stack("2rem") }, [
    box("arrival", grid("1.55fr 1fr", "8%", { "align-items": "center" }), [
      windowPlate("building", "building", "2 / 1", "1.65 / 1", "clip"),
      box("message", { base: stack("1.25rem") }, [heading({ size: ["2.75rem", "3.5rem", "4.5rem"], extra: { "max-width": "10ch" } }),
        copy("invitation", { "max-width": "34ch" }), copy("signature", italic)]),
    ]),
    box("reverse", grid("1fr 1fr auto", "5%", { ...rule, "padding-top": "1rem", "align-items": "start" }), [
      box("address-block", { base: stack("0.5rem") }, [
        copy("venue", capsType({ "font-size": "1.5rem" })), copy("address"),
      ]),
      box("hours", { base: stack("0.75rem") }, [
        box("slot", { base: { ...across, ...rule, "border-top-color": "token(line)", "padding-top": "0.75rem" } }, [
          copy("days", label, "item.days"), copy("time", {}, "item.time"),
        ]),
      ], { repeat: "hours" }), link(),
    ]),
  ]), "light", {}, { reverse: { "border-top-color": "line" }, slot: { "border-top-color": "line" } }),
};
