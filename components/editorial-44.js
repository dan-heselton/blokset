import { heading, fill, shade } from "./_lib/editorial.js";
import { across, action, box, copy, folio, image, italic, label, link, rule, stack, text } from "./_lib/folio.js";
import { pad } from "./_lib/themes.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-44", prefix: "editorial44", category: "editorial",
  name: "Hero / Landscape annual",
  description: "A landscape journal masthead with a dateline, panoramic cover photograph and inset story credit.",
  props: {
    heading: text("Open Country"), issue: text("The walking issue"), date: text("Autumn 2026"),
    cover: image("1470770841072-f978cf4d019e", "A lakeside cabin below the Dolomites", true),
    story: text("On foot through the Dolomites"), credit: text("A field diary by Lea Mori"),
    ...action("Read the diary"),
  },
  ...folio(box("component", { base: stack("1.25rem") }, [
    box("dateline", { base: { ...across, ...rule, "padding-top": "0.875rem" } }, [
      copy("issue", italic), copy("date", label),
    ]),
    heading({ tag: "h1", size: ["clamp(2.5rem, 12vw, 6rem)", "12vw", "clamp(7rem, 12vw, 11rem)"],
      extra: { "text-align": "center", "line-height": "1", "letter-spacing": "-0.04em" }, attrs: { "data-blok-split": "rise" } }),
    box("cover", {
      base: { position: "relative", display: "flex", "align-items": "flex-end", "min-height": "26rem", color: "token(surface)" },
      md: { "min-height": "32rem" },
    }, [
      fill("landscape", "cover"), shade("shade", "to bottom", "token(shade-clear) 35%, token(shade-strong)"),
      box("caption", {
        base: { ...across, ...stack("1rem"), position: "relative", width: "100%", ...pad("1.5rem") },
        md: { "flex-direction": "row", ...pad("2.5rem") },
      }, [box("byline", { base: stack("0.5rem") }, [
        heading({ tag: "h2", key: "story", bind: "story", size: ["1.875rem", "2.5rem"] }), copy("credit"),
      ]), link()]),
    ]),
  ]), "light", {
    height: { label: "Cover height", default: "panorama", options: {
      panorama: null, tall: { label: "Tall", styles: { cover: { base: { "min-height": "72vh" }, md: { "min-height": "72vh" } } } },
    } },
  }, { dateline: { "border-top-color": "line" } }),
};
