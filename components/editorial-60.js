import { box, copy, folio, image, label, stack, text } from "./_lib/folio.js";
import { caption, mark, title } from "./_lib/studies.js";
import { fill, shade } from "./_lib/editorial.js";
import { pad } from "./_lib/themes.js";

const weaves = ["twill", "plain"];
const draft = (key) => Array.from({ length: 64 }, (_, i) => {
  const diagonal = i % 8 + Math.floor(i / 8);
  const warp = key === "twill" ? diagonal % 4 < 2 : diagonal % 2 === 0;
  return mark(`${key}-thread-${i}`, { "background-color": warp ? "token(ink)" : "token(surface-2)" });
});

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-60", prefix: "editorial60", category: "editorial", name: "Textile / Loom draft",
  description: "A two-swatch specification desk shows how changing the weave changes the repeat, binding and suggested use.",
  props: {
    heading: text("Specify the weave"), room: image("1555041469-a586c61ea9bc", "Green sofa as a reference for an upholstery brief"),
    twill: text("Diagonal twill"), plain: text("Plain weave"),
    binding: text("2 over, 2 under"), plainBinding: text("1 over, 1 under"), caption: text("Weave draft / face side"),
    yarn: text("Select a binding for the upholstery brief."),
    note: text("The offset repeat makes a diagonal rib. Choose it when the cloth should drape around a curved seat."),
    plainNote: text("Every thread crosses its neighbour. Choose the even, flat face for a taut panel or a squared-off cushion."),
  },
  ...folio(box("component", { base: { position: "relative", overflow: "hidden", ...stack("0"), "background-color": "token(ink)" } }, [
    box("setting", { base: { position: "relative", top: "0", left: "0", width: "100%", height: "17rem" }, md: { position: "absolute", height: "100%" } }, [
      fill("room", "room"), shade("shade", "to top", "token(shade-mid), token(shade-clear)"),
    ]),
    box("workbench", { base: { position: "relative", display: "grid", "grid-template-columns": "1fr", "align-items": "end", "column-gap": "6%", "row-gap": "2rem", ...pad("1.25rem"), "min-height": "0" },
      md: { "grid-template-columns": "1.2fr 1fr", ...pad("2rem"), "min-height": "35rem" } }, [
    box("headline", { base: { ...stack("0.75rem"), ...pad("1rem"), "align-self": "end", "background-color": "token(shade-strong)", color: "token(surface)" } }, [title(), copy("yarn", caption)]),
    box("sheet", { base: { ...stack("1.25rem"), ...pad("1.25rem"), "background-color": "token(surface)", color: "token(ink)" } }, [
      box("keys", { base: { display: "flex", "column-gap": "1.5rem" } }, weaves.map(key => ({
        ...copy(key, { ...caption, cursor: "pointer", "padding-top": "0.75rem", "padding-bottom": "0.75rem", "text-decoration": "underline", "text-underline-offset": "0.3em" }), attrs: { "data-blok-tab": "" },
      }))),
      ...weaves.map(key => box(`${key}-panel`, { base: {} }, [box(`${key}-contents`, { base: stack("1rem") }, [
        box(`${key}-sample`, { base: { display: "grid", "grid-template-columns": "1fr 1fr", "column-gap": "1rem", "align-items": "end" } }, [
          box(`${key}-draft`, { base: { display: "grid", "grid-template-columns": "repeat(8, minmax(0, 1fr))", "aspect-ratio": "1 / 1" } }, draft(key), { decorative: true }),
          box(`${key}-notation`, { base: stack("0.5rem") }, [copy(`${key}-binding`, label, key === "twill" ? "binding" : "plainBinding"), copy(`${key}-caption`, caption, "caption")]),
        ]), copy(`${key}-note`, { "max-width": "40ch" }, key === "twill" ? "note" : "plainNote"),
      ])], { attrs: { "data-blok-tab-panel": "", ...(key === "plain" ? { hidden: "" } : {}) } })),
    ]),
    ]),
  ], { attrs: { "data-blok-tabs": "" } }), "dark"),
};
