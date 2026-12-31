import { absoluteUrl, site } from "@/config/site";
import { ui } from "@/content/en/ui";
import { normaliseUrl } from "@/lib/forms";
import { readForm, reply } from "@/lib/http";
import { FetchError } from "@/lib/safe-fetch";
import { checkSite } from "@/lib/seo-check";

export const runtime = "nodejs";

const userAgent = `${site.name}SeoChecker/1.0 (+${absoluteUrl("/tools/seo-checker/")})`;
const maximumAtOnce = 5;
let running = 0;

/** Reads one page for the visitor. Neither the address nor the report is saved. */
export async function POST(request: Request) {
  const text = ui.checker;
  const data = await readForm(request, "check");
  if (data === 429) return reply(request, 429, text.tooMany);
  if (typeof data === "number") return reply(request, data, text.problems.unreachable);

  const typed = (data.get("url") ?? "").trim().slice(0, 300);
  const url = normaliseUrl(typed);
  if (!url) return reply(request, 422, text.problems.address);
  if (running >= maximumAtOnce) return reply(request, 503, text.busy);

  running++;
  try {
    return reply(request, 200, text.done, { report: await checkSite(url, { userAgent, orHttp: !/^https:/i.test(typed) }) });
  } catch (error) {
    if (error instanceof FetchError) return reply(request, 422, text.problems[error.problem]);
    console.error("SEO check failed", { error });
    return reply(request, 500, text.problems.unreachable);
  } finally {
    running--;
  }
}
