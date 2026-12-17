import { box, copy, folio, image, label, plate, rule, stack, text } from "./_lib/folio.js";
import { caption, grid, mark } from "./_lib/studies.js";
import { practice, practiceHead } from "./_lib/stories.js";

const readings = [
  ["fabric", "Fabric", "Keep the frame; replace only the bays where water has reached the steel.", "1487958449943-2429e8be8625", "Angular white facade seen from street level"],
  ["daylight", "Daylight", "Open the deep plan to a second face of light before adding more glazing to the street.", "1600210492493-0946911123ea", "Living space opening onto a bright garden"],
  ["access", "Access", "Bring the step-free entrance onto the same route as the main front door.", "1497366754035-f200968a6e72", "Open circulation space in a shared workplace"],
  ["landscape", "Landscape", "Set the extension back from the mature canopy and give the roots a continuous bed.", "1441974231531-c6227db76b6e", "Sunlight filtering through a woodland canopy"],
  ["use", "Occupancy", "Keep the public rooms at ground level and reserve the quietest frontage for study.", "1497366216548-37526070297c", "Open-plan studio with shared worktables"],
  ["aftercare", "Aftercare", "Leave access to the joints and fittings that will need attention in ten years.", "1600607687920-4e2a09cf159d", "Interior with exposed finishes and a stair"],
];

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-70", prefix: "editorial70", category: "editorial", name: "Assessment / Six sightlines",
  description: "Select a design question to reveal its site photograph and recommendation behind a set of architectural fins.",
  props: {
    chapter: practice("Approach"),
    heading: text("Six readings of a site"), intro: text("A building rarely needs a single answer. Choose a line of enquiry to see what the survey team looks for."),
    ...Object.fromEntries(readings.flatMap(([key, name, note, id, alt]) => [[key, text(name)], [`${key}Note`, text(note)], [`${key}Photo`, image(id, alt)]])),
  },
  ...folio(box("component", grid("1fr 1.18fr", "6%", { "align-items": "center" }), [
    box("brief", { base: stack("1.75rem") }, [
      practiceHead(), copy("intro", { ...caption, "max-width": "37ch" }),
      box("questions", { base: { display: "grid", "grid-template-columns": "1fr 1fr", "column-gap": "1rem" } }, readings.map(([key], i) =>
        box(`${key}-key`, { base: { ...rule, "border-top-color": "token(line-inverse)", display: "flex", "align-items": "baseline", "column-gap": "0.5rem", cursor: "pointer", "padding-top": "1rem", "padding-bottom": "1rem" } }, [
          { tag: "div", key: `${key}-index`, text: `0${i + 1}`, decorative: true, style: { base: label } }, copy(`${key}-name`, caption, key),
        ], { attrs: { "data-blok-tab": "" } }))),
    ]),
    box("views", { base: { position: "relative" } }, readings.map(([key], i) =>
      box(`${key}-panel`, { base: {} }, [
        box(`${key}-scene`, { base: { position: "relative" } }, [
          plate(`${key}-image`, "6 / 5", "1 / 1", `${key}Photo`),
          mark(`${key}-glazing`, { position: "absolute", top: "0", left: "0", width: "100%", height: "100%", "background-color": "token(slate-wash)" }),
          ...[4, 13, 26, 44, 69].map((left, j) => mark(`${key}-fin-${j}`, {
            position: "absolute", top: "0", bottom: "0", left: `${left}%`, width: `${0.7 + j * 0.12}%`, "background-color": "token(ink)", opacity: "0.85",
          })),
        ]), copy(`${key}-note`, { ...caption, "padding-top": "0.875rem", "min-height": "4rem" }, `${key}Note`),
      ], { attrs: { "data-blok-tab-panel": "", ...(i ? { hidden: "" } : {}) } })), { attrs: { "aria-live": "polite" } }),
  ], { attrs: { "data-blok-tabs": "" } }), "dark", {}, Object.fromEntries(readings.map(([key]) => [`${key}-key`, { "border-top-color": "line" }]))),
};
