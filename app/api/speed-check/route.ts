import { ui } from "@/content/en/ui";
import { normaliseUrl } from "@/lib/forms";
import { readForm, reply } from "@/lib/http";
import { readSpeed } from "@/lib/speed";

export const runtime = "nodejs";

const maximumAtOnce = 5;
let running = 0;

/** Asks Google PageSpeed Insights about one page. Google loads the page, so this server never does. */
export async function POST(request: Request) {
  const text = ui.speed;
  const key = process.env.PAGESPEED_API_KEY;
  if (!key) return reply(request, 503, text.notReady);
  const data = await readForm(request, "speed");
  if (data === 429) return reply(request, 429, ui.checker.tooMany);
  if (typeof data === "number") return reply(request, data, text.failed);

  const url = normaliseUrl((data.get("url") ?? "").trim().slice(0, 300));
  if (!url) return reply(request, 422, ui.checker.problems.address);
  if (running >= maximumAtOnce) return reply(request, 503, ui.checker.busy);

  running++;
  try {
    const api = new URL(process.env.PAGESPEED_API_URL || "https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
    api.search = new URLSearchParams({ url, strategy: "mobile", category: "performance" }).toString();
    const response = await fetch(api, { headers: { "x-goog-api-key": key }, signal: AbortSignal.timeout(90_000) });
    if (response.status === 429) return reply(request, 503, text.busy);
    const report = response.ok ? readSpeed(await response.json(), url) : undefined;
    return report ? reply(request, 200, text.done, { report }) : reply(request, 422, text.failed);
  } catch (error) {
    console.error("Speed check failed", { error });
    return reply(request, 502, text.failed);
  } finally {
    running--;
  }
}
