import { fill, shade } from "./_lib/editorial.js";
import { box, copy, folio, image, label, plate, rule, stack, text } from "./_lib/folio.js";
import { caption, title } from "./_lib/studies.js";
import { pad } from "./_lib/themes.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-76", prefix: "editorial76", category: "editorial", name: "Coaching / Court notes",
  description: "A ruled coaching essay opens into a monochrome court panorama with a colour action still and three lesson cues.",
  props: {
    heading: text("The point before the point."), chapter: text("Courtside / Our approach"),
    intro: text("Most of our work happens before the racket meets the ball. We teach players to read the bounce, find their balance and choose a shot they can repeat."),
    story: text("Every session starts with a rally, not a basket. Watching how a player builds a point tells us more than counting perfect feeds."),
    court: image("1554068865-24cecd4e34b8", "An overhead view of a tennis player on a clay court"),
    player: image("1622279457486-62dcc4a431d6", "Tennis player reaching up with a racket on an outdoor court"),
    read: text("Read the bounce"), set: text("Set the feet"), finish: text("Finish the stroke"),
  },
  ...folio(box("component", { base: stack("0") }, [
    box("essay", { base: { ...stack("1rem"), "padding-left": "1rem", "margin-left": "4%", "border-left-width": "1px", "border-left-style": "dashed", "border-left-color": "token(line)", "padding-bottom": "2rem" },
      md: { "margin-left": "26%", "padding-left": "2rem" } }, [
      copy("chapter", label), title({ size: ["2.375rem", "3.25rem", "4rem"], extra: { "padding-top": "2rem" } }),
      copy("intro", { ...caption, "max-width": "47ch" }), copy("story", { ...caption, "max-width": "47ch" }),
    ]),
    box("court", { base: { position: "relative", overflow: "hidden", "background-color": "token(ink)", color: "token(surface)" } }, [
      fill("backdrop", "court", { filter: "grayscale(1)" }), shade("wash", "to right", "token(shade-mid), token(shade-strong)"),
      box("rally", { base: { display: "grid", "grid-template-columns": "1fr", "row-gap": "2rem", position: "relative", "align-items": "center", ...pad("1.25rem"), "column-gap": "4%" },
        md: { "grid-template-columns": "0.95fr 1.25fr", ...pad("3rem") } }, [
        box("still", { base: { width: "83%" }, md: { width: "100%" } }, [plate("player", "4 / 3")], { attrs: { "data-blok-reveal": "clip", "data-blok-subtle": "" } }),
        box("cues", { base: { ...rule, "border-top-color": "token(surface-muted)", "border-top-style": "dashed", "padding-top": "1.25rem", display: "flex", "flex-wrap": "wrap", "column-gap": "1.75rem", "row-gap": "0.75rem" } },
          ["read", "set", "finish"].map(key => copy(key, caption))),
      ]),
    ]),
  ]), "light", {}, { essay: { "border-left-color": "line" } }),
};
