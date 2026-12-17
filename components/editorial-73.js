import { fill, heading, shade } from "./_lib/editorial.js";
import { action, box, copy, image, label, link, plate, rule, stack, text } from "./_lib/folio.js";
import { caption, grid } from "./_lib/studies.js";
import { pad } from "./_lib/themes.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-73", prefix: "editorial73", category: "editorial", name: "Studio / Practice at dusk",
  description: "A movement studio introduction over a full-width practice photograph, with an inset class view and three teaching principles.",
  props: {
    heading: text("A little room to move."), intro: text("Come in as you are. We use the floor, the breath and the weight of the body to build a practice you can take home."),
    scene: image("1544367567-0f2fcb009e0b", "A practitioner stretching against the evening sky"),
    classPhoto: image("1518611012118-696072aa579a", "A small mat class practising balance together"),
    strength: text("Find your footing."), breath: text("Follow the breath."), recovery: text("Leave space for rest."),
    classNote: text("Floor class / 50 minutes"), description: text("Small groups, mats provided and time for a question after class. No previous practice needed."),
    ...action("See the class timetable"),
  },
  variants: { overlay: { label: "Photograph shade", default: "directional", options: {
    directional: null, dark: { label: "Evening", styles: { wash: { base: { "background-image": "linear-gradient(to right, token(shade-strong) 10%, token(overlay))" } } } },
  } } },
  tree: { role: "section", style: { base: { position: "relative", overflow: "hidden", "background-color": "token(ink)", color: "token(surface)" } }, children: [
    { ...fill("scene", "scene", { "object-position": "60% center" }), attrs: { "data-blok-scroll": "zoom", "data-blok-subtle": "" } },
    shade("wash", "to right", "token(shade-strong), token(shade-mid) 65%, token(shade-clear)"),
    box("stage", { base: { position: "relative", display: "flex", "flex-direction": "column", "justify-content": "space-between", "row-gap": "5rem", "min-height": "38rem", ...pad("1.5rem") },
      md: { ...pad("3rem"), "min-height": "42rem" } }, [
      box("opening", { base: { ...stack("1rem"), "max-width": "29rem", "align-items": "flex-start" } }, [
        heading({ size: ["2.5rem", "3.5rem", "4rem"] }), copy("intro"), link(),
      ]),
      box("lower", grid("0.85fr 1.45fr", "2%", { "align-items": "end" }), [
        box("still", { base: { width: "72%" }, md: { width: "100%" } }, [plate("class-photo", "3 / 2", "1.85 / 1", "classPhoto")], { attrs: { "data-blok-reveal": "clip", "data-blok-subtle": "" } }),
        box("class-notes", { base: { ...stack("1rem"), ...pad("1.25rem"), "background-color": "token(shade-strong)" } }, [
          copy("class-note", label, "classNote"),
          box("principles", { base: { display: "flex", "flex-wrap": "wrap", "column-gap": "1.5rem", "row-gap": "0.5rem" } }, ["strength", "breath", "recovery"].map(key => copy(key, caption))),
          copy("description", { ...caption, ...rule, "border-top-color": "token(line-inverse)", "padding-top": "0.875rem", "max-width": "55ch" }),
        ]),
      ]),
    ]),
  ] },
};
