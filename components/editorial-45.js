import { heading, ring } from "./_lib/editorial.js";
import { action, box, copy, folio, image, italic, label, link, plate, stack, text } from "./_lib/folio.js";
import { radius } from "./_lib/themes.js";
import { exhibition } from "./_lib/stories.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-45", prefix: "editorial45", category: "editorial",
  name: "Hero / Exhibition orbit",
  description: "An exhibition poster with an oval photograph between the title and visitor information.",
  props: {
    heading: text(exhibition.title), date: text(exhibition.dates),
    venue: text(exhibition.venue), description: text("Six summers above the tree line. A photographic record of the Alps from the doorways of its highest inhabited huts."),
    sky: image("1464822759023-fed622ff2c3b", "A forested alpine valley beneath snowy peaks", true),
    ...action("Plan a visit"),
  },
  motion: { enter: { preset: "fade-up", targets: ["heading", "orbit", "visit"], stagger: 0.06 } },
  ...folio(box("component", {
    base: { display: "grid", "grid-template-columns": "1fr", "align-items": "center", "row-gap": "3rem", "column-gap": "5%", "text-align": "center" },
    lg: { "grid-template-columns": "1fr 1.2fr 0.85fr", "text-align": "left" },
  }, [
    heading({ tag: "h1", size: ["3.5rem", "5rem", "clamp(4rem, 6.8vw, 6rem)"], extra: { "line-height": "1" } }),
    box("orbit", { base: { position: "relative", width: "74%", "max-width": "26rem", "margin-left": "auto", "margin-right": "auto" }, md: { width: "90%" } }, [
      plate("sky", "3 / 4", null, "sky", radius("50%")),
      ring("orbit-line", { top: "-4%", left: "4%", width: "92%", height: "108%", transform: "rotate(24deg)" }),
    ]),
    box("visit", { base: { ...stack("1.25rem"), "max-width": "24rem", "margin-left": "auto", "margin-right": "auto" } }, [
      copy("date", italic), copy("venue", label), copy("description"), link(),
    ]),
  ]), "dark", {}, { "orbit-line": {
    "border-top-color": "muted", "border-right-color": "muted", "border-bottom-color": "muted", "border-left-color": "muted",
  } }),
};
