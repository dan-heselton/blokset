import { capsType, heading } from "./_lib/editorial.js";
import { across, box, copy, folio, image, italic, label, plate, rule, stack, text } from "./_lib/folio.js";
import { pad } from "./_lib/themes.js";

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-48", prefix: "editorial48", category: "editorial",
  name: "Features / Inside the issue",
  description: "A tilted journal cover beside a table of contents with page numbers, bylines and optional story links.",
  props: {
    heading: text("In this issue"), masthead: text("Habitat"), number: text("Vol. 08"), subject: text("The garden issue"),
    cover: image("1441974231531-c6227db76b6e", "Sunlight filtering through a dense stand of trees"),
    showStoryLinks: { type: "boolean", default: false, description: "Enable once the stories have destination URLs." },
    stories: { type: "list", fields: { title: "text", author: "text", page: "text", href: "link" }, default: [
      { title: "The forest next door", author: "Lena Park", page: "06", href: "#" },
      { title: "Seeds in the post", author: "Ivo Lowe", page: "18", href: "#" },
      { title: "A wall for winter fruit", author: "Ada Bell", page: "32", href: "#" },
      { title: "After the last frost", author: "Evan Reed", page: "54", href: "#" },
    ] },
  },
  ...folio(box("component", {
    base: { display: "grid", "grid-template-columns": "1fr", "column-gap": "9%", "row-gap": "3rem", "align-items": "center" },
    md: { "grid-template-columns": "1fr 1.25fr" },
  }, [
    box("cover", { base: { ...stack("1rem"), ...pad("1.25rem"), width: "88%", "max-width": "27rem", "margin-left": "auto", "margin-right": "auto",
      transform: "rotate(-5deg)", "background-color": "token(surface)", color: "token(ink)" } }, [
      copy("masthead", capsType({ "font-size": "clamp(2rem, 5.2vw, 4.5rem)", "text-align": "center" })),
      plate("photo", "1 / 1", null, "cover"),
      box("imprint", { base: across }, [copy("subject", italic), copy("number", label)]),
    ]),
    box("contents", { base: stack("2rem") }, [
      heading({ size: ["2.75rem", "3rem", "4.75rem"] }),
      box("stories", { base: stack("1.5rem") }, [{
        tag: "div", key: "story",
        style: { base: { ...across, ...rule, "border-top-color": "token(line-inverse)", "padding-top": "1.25rem", color: "inherit", "text-decoration": "none" } },
        children: [
          box("entry", { base: stack("0.5rem") }, [
            { ...heading({ key: "title", bind: "item.title", tag: "h3", size: ["1.75rem", "2rem", "2.5rem"] }), if: "!showStoryLinks" },
            { tag: "a", key: "story-link", if: "showStoryLinks", href: "item.href", style: { base: { color: "inherit", "text-underline-offset": "0.2em" } }, children: [
              heading({ key: "linked-title", bind: "item.title", tag: "h3", size: ["1.75rem", "2rem", "2.5rem"] }),
            ] },
            copy("author", label, "item.author"),
          ]), copy("page", italic, "item.page"),
        ],
      }], { repeat: "stories" }),
    ]),
  ]), "dark", {}, { story: { "border-top-color": "line" } }),
};
