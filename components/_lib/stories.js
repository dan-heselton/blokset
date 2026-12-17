import { heading } from "./editorial.js";
import { box, copy, label, stack, text } from "./folio.js";
import { title } from "./studies.js";

// These are editable demo defaults, not hard-coded marks in the exported layouts.
export const exhibition = {
  title: "Above the valley", venue: "Yard Gallery", dates: "12 March to 8 May",
};
export const house = { name: "Beech House", place: "Surrey", season: "2027 season" };
export const practice = chapter => text(`Common Ground / ${chapter}`);
export const practiceHead = () => box("chapter-head", { base: stack("1.25rem") }, [
  copy("chapter", label), title({ size: ["2.375rem", "3rem", "3.875rem"], extra: { "max-width": "13ch" } }),
]);
export const houseTitle = (options = {}) => heading({
  size: ["2.75rem", "3.5rem", "4.75rem"], extra: { "line-height": "1.04", "letter-spacing": "-0.03em" }, ...options,
});
