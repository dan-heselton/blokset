// Wraps motion-core.js into the ESM and global builds.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const core = readFileSync(new URL("./motion-core.js", import.meta.url), "utf8");
const GSAP_CDN = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5";

// Gallery and code exports include SaaS helpers too. The footer keeps every editorial behaviour.
function coreSource(saas = true) {
  if (saas) return core;
  return core.replace(/\/\* saas:start \*\/[\s\S]*?\/\* saas:end \*\//g, "");
}

export const motionEsm = () => `// Blokset motion runtime (ESM). Requires: npm i gsap
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

${coreSource()}
const blokset = createBloksetMotion(gsap, ScrollTrigger);

/** Initialise behaviours inside \`root\` (defaults to the whole document). Safe to call repeatedly. */
export function initMotion(root) {
  blokset.init(root);
}

if (typeof window !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => blokset.init());
  else blokset.init();
}
`;

export const motionDts = () => `export declare function initMotion(root?: Element | Document): void;\n`;

export const motionGlobal = (saas = true) => `/* Blokset motion runtime (global). Load GSAP + ScrollTrigger first. Exposes window.Blokset. */
(function () {
${coreSource(saas)}
  var blokset = createBloksetMotion(window.gsap, window.ScrollTrigger);
  window.Blokset = blokset;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { blokset.init(); });
  else blokset.init();
})();
`;

/** Webflow Site settings → Custom code rejects anything over this many characters. */
export const WEBFLOW_CUSTOM_CODE_LIMIT = 50000;

// Only the gallery build needs the minifier, never the generated sites or CLI list/add.
const require = createRequire(import.meta.url);
let footer;

/** Paste into Webflow → Site settings → Custom code → Footer (or page settings). */
export const webflowFooterCode = () => {
  if (footer) return footer;
  const { code } = require("esbuild").transformSync(motionGlobal(false), { minify: true, target: "es2020" });
  const html = `<!-- Blokset motion: paste into Site settings → Custom code → Footer code. One snippet for every component. -->
<script src="${GSAP_CDN}/gsap.min.js"></script>
<script src="${GSAP_CDN}/ScrollTrigger.min.js"></script>
<script>
${code.trim()}
</script>
`;
  if (html.length > WEBFLOW_CUSTOM_CODE_LIMIT) {
    throw new Error(`Webflow footer code is ${html.length} characters. Site settings custom code allows ${WEBFLOW_CUSTOM_CODE_LIMIT}.`);
  }
  return (footer = html);
};

export const gsapCdnTags = () =>
  `<script src="${GSAP_CDN}/gsap.min.js"></script>\n<script src="${GSAP_CDN}/ScrollTrigger.min.js"></script>`;
