import { across, box, copy, folio, label, rule, stack, text } from "./_lib/folio.js";
import { caption, title } from "./_lib/studies.js";
import { pad } from "./_lib/themes.js";
import { practice, practiceHead } from "./_lib/stories.js";

const desks = [
  ["survey", "Site survey", "Eli Porter", "Before a design exists, we find out what the site can support.", "Measured drawings", "Condition register", "2 weeks"],
  ["brief", "Project brief", "Nina Dale", "We turn the competing wishes of a client group into one brief that the whole team can work from.", "Client workshops", "Room schedules", "4 weeks"],
  ["delivery", "Site delivery", "Theo Ames", "We coordinate the trades, inspect the details and keep the client informed as the work takes shape.", "Weekly inspections", "Cost reporting", "On site"],
  ["care", "Building care", "Ada West", "We return after occupation to see which details have aged well and which need another pass.", "Seasonal visits", "Care manual", "12 months"],
];

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-71", prefix: "editorial71", category: "editorial", name: "Services / Partner desks",
  description: "Four service spines open into partner-led briefs with deliverables and engagement lengths.",
  props: {
    chapter: practice("Services"),
    heading: text("Four desks, one practice"), intro: text("Start where your project is. Open a desk to see who leads the work, what you receive and how long we stay involved."),
    ...Object.fromEntries(desks.flatMap(([key, name, lead, note, a, b, term]) => [[key, text(name)], [`${key}Lead`, text(lead)], [`${key}Note`, text(note)],
      [`${key}A`, text(a)], [`${key}B`, text(b)], [`${key}Term`, text(term)]])),
  },
  ...folio(box("component", { base: stack("2.5rem") }, [
    box("intro", { base: { ...across, "align-items": "flex-end", "flex-wrap": "wrap", "row-gap": "1rem" } }, [
      practiceHead(), copy("summary", { ...caption, "max-width": "36ch" }, "intro"),
    ]),
    box("desks", { base: { display: "flex", "flex-direction": "column", "row-gap": "1px", "column-gap": "1px", "min-height": "0" }, lg: { "flex-direction": "row", "min-height": "28rem" } }, desks.map(([key], i) =>
      box(`${key}-desk`, { base: { ...stack("1rem"), ...pad("1rem"), "min-width": "0", overflow: "hidden", "flex-basis": "auto", "flex-grow": "0", "background-color": "token(ink-2)", "background-image": "linear-gradient(150deg, token(slate-wash), token(shade-clear))" },
        lg: { "flex-basis": "0px", "flex-grow": i ? "1" : "3.5", ...pad("1.5rem") } }, [
        box(`${key}-trigger`, { base: { ...stack("0.75rem"), cursor: "pointer", "min-height": "2.75rem" }, lg: { "min-height": "9rem" } }, [
          { tag: "div", key: `${key}-index`, text: `0${i + 1}`, decorative: true, style: { base: label } },
          title({ tag: "h3", key: `${key}-name`, bind: key, size: ["1.5rem", "1.875rem"] }),
        ], { attrs: { "data-blok-columns-trigger": "" } }),
        box(`${key}-detail`, { base: {} }, [
          box(`${key}-content`, { base: stack("1.25rem") }, [
            copy(`${key}-lead`, label, `${key}Lead`), copy(`${key}-note`, { ...caption, "max-width": "44ch" }, `${key}Note`),
            ...["A", "B", "Term"].map(field => copy(`${key}-${field.toLowerCase()}`, { ...caption, ...rule, "border-top-color": "token(line-inverse)", "padding-top": "0.75rem" }, `${key}${field}`)),
          ]),
        ], { attrs: { "data-blok-columns-media": "", ...(i ? { hidden: "" } : {}) } }),
      ], { attrs: { "data-blok-columns-item": "" } })), { attrs: { "data-blok-columns": "" } }),
  ]), "dark", {}, Object.fromEntries(desks.flatMap(([key]) => [[`${key}-desk`, { "background-color": "panel" }], ...["a", "b", "term"].map(field => [`${key}-${field}`, { "border-top-color": "line" }])]))),
};
