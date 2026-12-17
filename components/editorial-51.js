import { fill, heading, shade } from "./_lib/editorial.js";
import { across, action, box, copy, folio, image, label, link, stack, text } from "./_lib/folio.js";
import { pad } from "./_lib/themes.js";
import { house, houseTitle } from "./_lib/stories.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-51", prefix: "editorial51", category: "editorial",
  name: "Pricing / Season ticket",
  description: "An immersive garden membership portrait with a compact admission and price panel.",
  props: {
    heading: text("Garden pass"), admission: text(`${house.name} / Admits two`), season: text(house.season),
    garden: image("1441974231531-c6227db76b6e", "Sunlight between tall trees on a woodland walk"),
    description: text("Come back for every flowering, from the first snowdrops to the last dahlias. Includes six early mornings with the gardeners."),
    price: text("£84"), period: text("For one year"), terms: text("Single payment. No automatic renewal."),
    ...action("Buy a pass"),
  },
  ...folio(box("component", { base: { position: "relative", overflow: "hidden", ...stack("6rem"), "justify-content": "space-between", "min-height": "34rem", ...pad("1.5rem"), color: "token(surface)" }, md: { ...pad("3rem") } }, [
    { ...fill("garden", "garden"), attrs: { "data-blok-scroll": "zoom", "data-blok-subtle": "" } }, shade("veil", "to top", "token(shade-strong), token(shade-clear) 65%, token(overlay)"),
    box("mast", { base: { position: "relative", ...across } }, [copy("admission", label), copy("season", label)]),
    box("lower", { base: { position: "relative", display: "grid", "grid-template-columns": "1fr", "row-gap": "1.5rem", "column-gap": "8%", "align-items": "end" }, md: { "grid-template-columns": "2fr 1fr" } }, [
      box("invitation", { base: stack("1rem") }, [houseTitle(), copy("description", { "max-width": "40ch" })]),
      box("admission-card", { base: { ...stack("0.75rem"), ...pad("1.25rem"), "background-color": "token(surface)", color: "token(ink)" } }, [
        box("cost", { base: across }, [heading({ key: "price", bind: "price", tag: "p", size: ["2.75rem", "3.5rem"] }), copy("period", label)]), copy("terms"), link(),
      ]),
    ]),
  ]), "dark"),
};
