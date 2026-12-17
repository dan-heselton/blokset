import { action, box, copy, folio, image, label, link, photo, plate, rule, stack, text } from "./_lib/folio.js";
import { caption, grid, title } from "./_lib/studies.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-65", prefix: "editorial65", category: "editorial", name: "Guesthouse / Rooms by floor",
  description: "A vertical cutaway directory locates each guest room by floor, with its outlook and nightly rate aligned to the landing.",
  props: {
    heading: text("Stay upstairs"), facade: image("1487958449943-2429e8be8625", "White architectural facade seen from below"), note: text("Choose a floor to look inside. All three rooms are reached by stairs; breakfast is served in the ground-floor kitchen."),
    rooms: { type: "list", fields: { level: "text", name: "text", view: "text", rate: "text", image: "image" }, default: [
      { level: "03", name: "The eaves", view: "Across the rooftops", rate: "£155 / night", image: photo("1615529182904-14819c35db37", "Bright room with sheer curtains") },
      { level: "02", name: "Garden room", view: "Into the pear trees", rate: "£140 / night", image: photo("1600210492493-0946911123ea", "Sitting room with windows onto the garden") },
      { level: "01", name: "Corner room", view: "Over the market square", rate: "£125 / night", image: photo("1618221195710-dd6b41faaea6", "Timber-panelled sitting room with low seating") },
    ] }, ...action("Enquire about a room"),
  },
  ...folio(box("component", grid("0.8fr 1.65fr", "6%", { "align-items": "end" }), [
    box("house", { base: stack("1.25rem") }, [title(), box("preview", { base: {} }, [plate("facade", "2 / 1", "4 / 5")], { attrs: { "data-blok-swap-figure": "" } }), copy("note", { ...caption, "max-width": "35ch" })]),
    box("directory", { base: stack("1.25rem") }, [
      box("floors", { base: stack("0") }, [
        box("floor", { base: { display: "grid", cursor: "pointer", "grid-template-columns": "4.25rem 1fr", "column-gap": "1rem", ...rule, "align-items": "center" },
          lg: { "grid-template-columns": "6rem 1fr auto" } }, [
          copy("level", { ...caption, "font-size": "clamp(2.375rem, 4vw, 4rem)", "padding-top": "1.25rem", "padding-bottom": "1.25rem",
            "border-right-style": "solid", "border-right-width": "1px", "border-right-color": "token(line)" }, "item.level"),
          box("room", { base: stack("0.375rem") }, [title({ tag: "h3", key: "name", bind: "item.name", size: ["1.625rem", "2rem"] }), copy("view", caption, "item.view")]),
          { ...copy("rate", label, "item.rate"), style: { base: { ...label, "margin-top": "0", "margin-bottom": "1rem", "grid-column-start": "2" }, lg: { "grid-column-start": "3", "margin-bottom": "0" } } },
        ], { attrs: { "data-blok-swap-row": "", "data-blok-src": "=item.image.src", "data-blok-alt": "=item.image.alt" } }),
      ], { repeat: "rooms" }), link(),
    ]),
  ], { attrs: { "data-blok-swap": "" } }), "light", {}, { floor: { "border-top-color": "line" }, level: { "border-right-color": "line" } }),
};
