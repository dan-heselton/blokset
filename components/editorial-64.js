import { across, box, copy, folio, image, label, plate, stack, text } from "./_lib/folio.js";
import { caption } from "./_lib/studies.js";
import { inset0, pad } from "./_lib/themes.js";
import { exhibition } from "./_lib/stories.js";
import { heading } from "./_lib/editorial.js";

const works = [
  ["valley", "5 / 4"], ["lake", "4 / 5"], ["ridge", "1 / 1"],
];

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-64", prefix: "editorial64", category: "editorial", name: "Exhibition / Hanging height",
  description: "An asymmetric exhibition hang pairs a lead landscape with two companion prints; select a photograph to inspect it at full size.",
  props: {
    heading: text(exhibition.title), run: text(`${exhibition.venue} / Select a print`), dates: text(exhibition.dates), close: text("Back to the wall"),
    valley: image("1470071459604-3b5ec3a7fe05", "Cloud moving over a mountain valley"),
    lake: image("1470770903676-69b98201ea1c", "Alpine landscape reflected in a lake"),
    ridge: image("1464822759023-fed622ff2c3b", "Snow-tipped peaks seen across a forested valley"),
    valleyTitle: text("Mist over scree"), lakeTitle: text("Still basin"), ridgeTitle: text("Last snow"),
  },
  ...folio(box("component", { base: stack("1.5rem") }, [
    box("header", { base: { ...across, "flex-wrap": "wrap", "row-gap": "0.5rem" } }, [heading({ size: ["2.75rem", "3.5rem", "4.5rem"] }), copy("run", label)]),
    box("hang", { base: { display: "grid", "grid-template-columns": "1fr 1fr", "align-items": "end", "row-gap": "1.5rem", "column-gap": "2%" }, md: { "grid-template-columns": "2fr 0.85fr 1fr" } },
      works.map(([key, ratio], i) => box(`${key}-work`, { base: { ...stack("0.75rem"), cursor: "zoom-in", "grid-column-end": i ? "auto" : "span 2" }, md: { "grid-column-end": "auto" } }, [
        { ...plate(key, ratio), attrs: { "data-blok-reveal": "clip", "data-blok-subtle": "", "data-blok-delay": String(i * 0.06) } }, copy(`${key}-title`, caption, `${key}Title`),
      ], { attrs: { "data-blok-lightbox-item": "", "data-blok-caption": `=${key}Title`, "aria-label": `=${key}Title` } }))),
    copy("dates", label),
    box("viewer", { base: { ...inset0, position: "fixed", "z-index": "100",
      ...pad("1.5rem"), "background-color": "token(ink)", color: "token(surface)" } }, [
      box("viewer-head", { base: across }, [
        { ...copy("viewer-title", label, "valleyTitle"), attrs: { "data-blok-lightbox-caption": "" } },
        { tag: "div", key: "close", bind: "close", attrs: { "data-blok-lightbox-close": "" }, style: { base: { ...caption, ...pad("0.75rem"), cursor: "pointer", "text-decoration": "underline" } } },
      ]),
      { tag: "img", key: "enlargement", bind: "valley", attrs: { "data-blok-lightbox-image": "" },
        style: { base: { width: "100%", height: "72vh", "object-fit": "contain" } } },
    ], { attrs: { "data-blok-lightbox-dialog": "", "aria-label": "=heading", hidden: "" } }),
  ], { attrs: { "data-blok-lightbox": "" } }), "dark"),
};
