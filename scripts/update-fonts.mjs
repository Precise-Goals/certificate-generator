// Refreshes src/data/google-fonts.json. Run with: npm run fonts
import { writeFile } from "node:fs/promises";

const response = await fetch("https://fonts.google.com/metadata/fonts");
if (!response.ok) throw new Error(`Google Fonts answered ${response.status}`);
const { familyMetadataList } = JSON.parse((await response.text()).replace(/^\)\]\}'/, ""));

// Each entry is "Family|Category|upright weights|italic weights", one digit per weight (4 = 400).
const digits = (fonts, pattern) =>
  Object.keys(fonts).filter((key) => pattern.test(key)).map((key) => key[0]).sort().join("");
const entries = familyMetadataList
  .filter(({ family }) => !/^(Material (Icons|Symbols)|Adobe Blank)/.test(family))
  .sort((a, b) => a.popularity - b.popularity)
  .map(({ family, category, fonts }) =>
    [family, category, digits(fonts, /^[1-9]00$/), digits(fonts, /^[1-9]00i$/)].join("|"),
  )
  .filter((entry) => !entry.endsWith("||"));

await writeFile(new URL("../src/data/google-fonts.json", import.meta.url), `${JSON.stringify(entries, null, 0)}\n`);
console.log(`Saved ${entries.length} families`);
