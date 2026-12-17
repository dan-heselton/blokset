import { across, action, box, copy, folio, image, label, link, rule, stack, text } from "./_lib/folio.js";
import { caption, grid, title } from "./_lib/studies.js";
import { windowPlate } from "./_lib/spreads.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-50", prefix: "editorial50", category: "editorial",
  name: "Pricing / Studio rate sheet",
  description: "A daylight studio portrait sits beside a booking ledger with session lengths and right-aligned prices.",
  props: {
    heading: text("Studio hire"), currency: text("London / GBP"), terms: text("All bookings include the daylight studio, two paper rolls and use of the darkroom."),
    rates: { type: "list", fields: { session: "text", price: "text", hours: "text" }, default: [
      { session: "Test shoot", price: "£95", hours: "Two hours, weekdays before noon" },
      { session: "Half day", price: "£180", hours: "9 am to 1 pm or 2 pm to 6 pm" },
      { session: "Full day", price: "£320", hours: "9 am to 6 pm, including setup" },
      { session: "Overtime", price: "£55", hours: "Per additional hour, by arrangement" },
    ] },
    ...action("Check studio availability"),
    room: image("1497366811353-6870744d04b2", "A long worktable beside floor-to-ceiling studio windows"),
  },
  ...folio(box("component", grid("1.2fr 1fr", "7%", { "align-items": "center" }), [
    windowPlate("interior", "room", "7 / 4", "1 / 1"),
    box("ledger", { base: stack("1.5rem") }, [copy("currency", label), title(), copy("terms", { ...caption, "max-width": "42ch" }),
      box("rates", { base: stack("0") }, [
        box("rate", { base: { ...across, ...rule, "padding-top": "1rem", "padding-bottom": "1rem" } }, [
          box("session-line", { base: stack("0.25rem") }, [title({ key: "session", tag: "h3", bind: "item.session", size: ["1.375rem", "1.625rem"] }), copy("hours", caption, "item.hours")]),
          copy("price", { ...label, "white-space": "nowrap" }, "item.price"),
        ]),
      ], { repeat: "rates" }), link(),
    ]),
  ]), "light", {}, { rate: { "border-top-color": "line" } }),
};
