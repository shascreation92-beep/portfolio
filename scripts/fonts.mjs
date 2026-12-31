/**
 * Picks the slab font for this build. Guka is a paid font and this repository is public,
 * so its file is never committed: put it at fonts/private/guka.woff2 on the machine that
 * builds the site. Without it the build uses Hepta Slab, a free font with a similar shape.
 */
import { copyFileSync, existsSync, mkdirSync, openSync, readSync, closeSync } from "node:fs";
import { fileURLToPath } from "node:url";

const fonts = fileURLToPath(new URL("../fonts/", import.meta.url));
const guka = `${fonts}private/guka.woff2`;
const licensed = existsSync(guka);

if (licensed) {
  const head = Buffer.alloc(4);
  const file = openSync(guka, "r");
  readSync(file, head, 0, 4, 0);
  closeSync(file);
  if (head.toString("latin1") !== "wOF2") {
    console.error("fonts/private/guka.woff2 is not a WOFF2 file. Use the web font file from your license download.");
    process.exit(1);
  }
}

mkdirSync(`${fonts}active`, { recursive: true });
copyFileSync(licensed ? guka : `${fonts}hepta-slab-variable.woff2`, `${fonts}active/slab.woff2`);
console.log(licensed ? "Font: Guka" : "Font: Hepta Slab, the temporary stand-in. Add fonts/private/guka.woff2 to use Guka.");
