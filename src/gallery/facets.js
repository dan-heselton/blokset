// Discovery tags are independent of the original spec category and export collection.
export const vibes = {
  editorial: "Editorial", ecommerce: "Ecommerce", saas: "SaaS",
  portfolio: "Portfolio", careers: "Careers", marketing: "Marketing",
};

export const stories = {
  practice: "Studio practice", living: "Homes & hospitality",
  culture: "Arts & publishing", objects: "Objects & craft",
};

const editorialTypes = {
  hero: [27, 32, 44, 45, 57], about: [1, 6, 10, 15, 19, 29, 69, 72, 73, 76],
  statement: [5, 8, 18, 22, 35, 75], features: [9, 11, 20, 21, 24, 34, 38, 40, 42, 46, 48, 59, 62, 70],
  process: [12, 26], services: [13, 17, 30, 71], work: [14, 23, 25, 33, 49, 54, 58],
  contact: [16, 37, 55], team: [28, 56, 68], gallery: [31, 36, 64],
  carousel: [39, 41, 43, 67], product: [47, 60, 74], pricing: [50, 51, 53, 65],
  events: [52, 63], resources: [61],
};
const editorialStories = {
  living: [15, 16, 17, 19, 21, 23, 24, 25, 27, 29, 30, 31, 32, 36, 37, 38, 39, 41, 42, 43, 46, 49, 51, 53, 54, 57, 59, 65, 67, 73, 75, 76],
  culture: [1, 5, 6, 8, 9, 35, 44, 45, 48, 52, 55, 61, 63, 64],
  objects: [18, 20, 33, 34, 40, 47, 56, 58, 60, 62, 74],
  practice: [10, 11, 12, 13, 14, 22, 26, 28, 50, 68, 69, 70, 71, 72],
};
const lookup = (groups, id) => Object.keys(groups).find(key => groups[key].includes(id));
const shop = new Set(["hero-31", "features-41", "features-42", "specs-01", "editorial-47", "editorial-51", "editorial-60", "editorial-74"]);

// Keep matching sections adjacent in the order a visitor would encounter them.
const sets = [
  ["Beech House", [57, 49, 51]],
  ["Common Ground", [69, 68, 70, 71]],
  ["Yard Gallery", [45, 64, 55]],
  ["Mara Bell", [56, 47, 58]],
];

export function facetsOf(spec) {
  if (spec.id.startsWith("ecommerce-")) {
    return { type: spec.category, vibes: ["ecommerce"], setName: "Mara Bell", order: Number(spec.id.split("-")[1]) };
  }
  const editorial = spec.category === "editorial";
  const number = Number(spec.id.split("-").at(-1));
  const type = editorial ? lookup(editorialTypes, number) || "features"
    : spec.name.startsWith("Product /") ? "product" : spec.category;
  const story = editorial ? lookup(editorialStories, number) : undefined;
  const set = editorial ? sets.find(([, ids]) => ids.includes(number)) : null;
  const tags = [];
  if (editorial) tags.push("editorial");
  if (shop.has(spec.id) || type === "product") tags.push("ecommerce");
  if (spec.collection === "saas") tags.push("saas");
  if (["portfolio", "work", "gallery", "offgrid"].includes(type) || /^Work \//.test(spec.name)) tags.push("portfolio");
  if (type === "careers") tags.push("careers");
  if (!tags.length) tags.push("marketing");
  return { type, story, vibes: tags, setName: set?.[0], order: set ? sets.indexOf(set) * 10 + set[1].indexOf(number) : Infinity };
}
