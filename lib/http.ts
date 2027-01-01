import { tooManySends } from "./rate-limit";

const maximumBody = 20_000;

/** Reads a form post. Returns a status code when the request should be refused. Each limit name is counted on its own. */
export async function readForm(request: Request, limit = "send"): Promise<URLSearchParams | 403 | 413 | 415 | 429> {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {
      return 403;
    }
    if (originHost !== host) return 403;
  }
  if (!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded")) return 415;
  if (Number(request.headers.get("content-length") ?? 0) > maximumBody) return 413;
  const body = await request.text();
  if (body.length > maximumBody) return 413;
  // The whole chain, because the host may put more than one proxy in front and the last entry would then be the same for everybody.
  const address = request.headers.get("x-forwarded-for") || "unknown";
  if (tooManySends(`${limit} ${address}`)) return 429;
  return new URLSearchParams(body);
}

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);

/** JSON for the page script, or a small page for visitors without JavaScript. */
export function reply(request: Request, status: number, message: string, extra: Record<string, unknown> = {}) {
  const headers = { "cache-control": "no-store", "x-robots-tag": "noindex" };
  if (request.headers.get("accept")?.includes("application/json")) {
    return Response.json({ ok: status === 200, message, ...extra }, { status, headers });
  }
  const title = status === 200 ? "Message sent" : "Message not sent";
  return new Response(
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${title}</title><body style="font:18px/1.5 system-ui;max-width:34rem;margin:15vh auto;padding:0 20px"><h1>${title}</h1><p>${escapeHtml(message)}</p><p><a href="/">Back to the home page</a></p></body></html>`,
    { status, headers: { ...headers, "content-type": "text/html; charset=utf-8" } },
  );
}
