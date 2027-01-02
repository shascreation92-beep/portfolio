// Saves the list of live pages that the tests compare with. Run it after a production build, when you added or removed a page on purpose.
import { readFileSync, writeFileSync } from "node:fs";

const sitemap = readFileSync(".next/server/app/sitemap.xml.body", "utf8");
const addresses = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname).sort();
writeFileSync("tests/site/addresses.txt", `${addresses.join("\n")}\n`);
console.log(`Saved ${addresses.length} addresses.`);
