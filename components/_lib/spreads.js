import { box, plate } from "./folio.js";

// Clip the moving photograph, not its caption or the adjacent reading column.
export function windowPlate(key, bind, ratio, wide, motion = "zoom") {
  const image = plate(key, ratio, wide, bind);
  return box(`${key}-window`, { base: { overflow: "hidden", position: "relative" } }, [
    motion === "zoom" ? { ...image, attrs: { "data-blok-scroll": "zoom", "data-blok-subtle": "" } } : image,
  ], motion === "clip" ? { attrs: { "data-blok-reveal": "clip", "data-blok-subtle": "" } } : {});
}
