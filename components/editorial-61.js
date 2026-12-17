import { across, box, copy, folio, image, label, rule, stack, text } from "./_lib/folio.js";
import { caption, grid, title } from "./_lib/studies.js";
import { windowPlate } from "./_lib/spreads.js";

const bindings = ["brick", "glass", "timber"];

/** @type {import("../src/types").ComponentSpec} */
export default {
  id: "editorial-61", prefix: "editorial61", category: "editorial", name: "Library / Reading shelf",
  description: "A photographic material index links three architectural reading recommendations to their catalogue records.",
  props: {
    heading: text("Off the shelf"), note: text("Books that leave the reading room and follow us onto site. This month: what walls are made of."),
    brick: text("Brick"), brickAuthor: text("William Hall"), brickLink: { type: "link", default: "https://search.worldcat.org/search?q=Brick+William+Hall+Phaidon" },
    glass: text("Glass Houses"), glassAuthor: text("Phaidon Editors"), glassLink: { type: "link", default: "https://search.worldcat.org/search?q=Glass+Houses+Phaidon" },
    timber: text("Wood"), timberAuthor: text("William Hall"), timberLink: { type: "link", default: "https://search.worldcat.org/search?q=Wood+William+Hall+Phaidon" },
    brickPhoto: { type: "image", default: { src: "https://threejs.org/examples/textures/brick_diffuse.jpg", alt: "Red clay bricks with varied firing marks and pale mortar" } },
    glassPhoto: image("1486406146926-c627a92ad1ab", "Glass curtain walls reflecting the sky"),
    timberPhoto: { type: "image", default: { src: "https://threejs.org/examples/textures/hardwood2_diffuse.jpg", alt: "Close view of knots and grain in honey-coloured timber boards" } },
  },
  ...folio(box("component", { base: stack("2rem") }, [
    box("intro", { base: { ...across, "flex-wrap": "wrap", "row-gap": "1rem" } }, [title(), copy("note", { ...caption, "max-width": "38ch" })]),
    box("books", grid("1fr 1fr 1fr", "0.75rem", { "align-items": "start" }), bindings.map(key => ({
      tag: "a", key, href: `${key}Link`, style: { base: { ...stack("0.75rem"), color: "inherit", "text-decoration": "none" } },
      children: [windowPlate(`${key}-study`, `${key}Photo`, "2 / 1", "1.8 / 1", "clip"),
        box(`${key}-identity`, { base: { ...across, ...rule, "padding-top": "0.75rem" } }, [copy(`${key}-title`, { ...caption, "font-size": "1.625rem", "text-decoration": "underline", "text-underline-offset": "0.2em" }, key),
          { tag: "div", key: `${key}-arrow`, text: "↗", decorative: true }]), copy(`${key}-subject`, label, `${key}Author`)],
    }))),
  ]), "light", {}, Object.fromEntries(bindings.map(key => [`${key}-identity`, { "border-top-color": "line" }]))),
};
