/**
 * Asks a running site for every picture size its pages offer, so the first visitors do not wait
 * while the server makes them.   node scripts/warm-images.mjs http://127.0.0.1:3101
 */
const origin = process.argv[2];
const read = async (path) => {
  const response = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`${path} answered ${response.status}`);
  return response.text();
};

const sitemap = await read("/sitemap.xml");
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
const pictures = new Set();
for (const page of pages) {
  for (const [, set] of (await read(page)).matchAll(/srcSet="([^"]+)"/gi)) {
    for (const entry of set.replaceAll("&amp;", "&").split(", ")) pictures.add(entry.split(" ")[0]);
  }
}

const waiting = [...pictures].filter((url) => url.startsWith("/_next/image"));
const total = waiting.length;
let failed = 0;
const worker = async () => {
  for (let url = waiting.pop(); url; url = waiting.pop()) {
    try {
      const response = await fetch(new URL(url, origin), { headers: { accept: "image/avif,image/webp" }, signal: AbortSignal.timeout(60_000) });
      await response.arrayBuffer();
      if (!response.ok) failed++;
    } catch {
      failed++;
    }
  }
};
await Promise.all([worker(), worker()]);
console.log(`Prepared ${total - failed} of ${total} picture sizes from ${pages.length} pages.`);
if (total === 0 || failed > 0) process.exitCode = 1;
