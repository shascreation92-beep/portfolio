import { lookup as dnsLookup, type LookupAddress } from "node:dns";
import http from "node:http";
import https from "node:https";
import { BlockList, isIP } from "node:net";

/**
 * Reads a public web page that a visitor typed in. The visitor chooses the address, so this must
 * never reach our own server or a private network. Each address is checked after the DNS lookup,
 * on the connection that is really made, and again after every redirect.
 */
const blocked = new BlockList();
for (const [range, bits] of [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16], ["172.16.0.0", 12],
  ["192.0.0.0", 24], ["192.0.2.0", 24], ["192.88.99.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15],
  ["198.51.100.0", 24], ["203.0.113.0", 24], ["224.0.0.0", 4], ["240.0.0.0", 4],
] as const) blocked.addSubnet(range, bits, "ipv4");
/** Only 2000::/3 is public. These parts of it are not, or can carry a private IPv4 address. */
for (const [range, bits] of [["2001::", 23], ["2001:db8::", 32], ["2002::", 16], ["3fff::", 20]] as const) blocked.addSubnet(range, bits, "ipv6");
const publicV6 = new BlockList();
publicV6.addSubnet("2000::", 3, "ipv6");

export function isPublicAddress(address: string) {
  const version = isIP(address);
  if (version === 4) return !blocked.check(address, "ipv4");
  return version === 6 && publicV6.check(address, "ipv6") && !blocked.check(address, "ipv6");
}

export type FetchProblem = "address" | "private" | "timeout" | "redirects" | "unreachable";

export class FetchError extends Error {
  readonly problem: FetchProblem;
  constructor(problem: FetchProblem) {
    super(problem);
    this.problem = problem;
  }
}

export interface Fetched {
  url: string;
  status: number;
  headers: http.IncomingHttpHeaders;
  body: string;
  /** Milliseconds from the request to the first byte of the last answer. */
  wait: number;
  redirects: number;
}

interface Options {
  userAgent: string;
  /** One limit for the whole chain of redirects. */
  signal: AbortSignal;
  maxBytes?: number;
  /** Tests replace this to reach a server on this machine. */
  isAllowed?: (address: string) => boolean;
  anyPort?: boolean;
}

const maximumRedirects = 5;

function requestOnce(url: URL, { userAgent, signal, maxBytes = 2_000_000, isAllowed = isPublicAddress }: Options) {
  return new Promise<Omit<Fetched, "url" | "redirects">>((resolve, reject) => {
    const started = performance.now();
    const request = (url.protocol === "https:" ? https : http).request(
      url,
      {
        signal,
        agent: false,
        headers: { "user-agent": userAgent, accept: "text/html,application/xhtml+xml,text/plain,application/xml;q=0.8", "accept-encoding": "identity" },
        lookup: (host, options, done) =>
          dnsLookup(host, { ...options, all: true }, (error, addresses: LookupAddress[]) => {
            if (error) return done(error, "", 0);
            if (addresses.length === 0 || !addresses.every(({ address }) => isAllowed(address))) return done(new FetchError("private"), "", 0);
            if (options.all) (done as unknown as (error: null, all: LookupAddress[]) => void)(null, addresses);
            else done(null, addresses[0].address, addresses[0].family);
          }),
      },
      (response) => {
        const wait = performance.now() - started;
        const chunks: Buffer[] = [];
        let size = 0;
        const finish = () => resolve({ status: response.statusCode ?? 0, headers: response.headers, body: Buffer.concat(chunks).subarray(0, maxBytes).toString("utf8"), wait });
        response.on("data", (chunk: Buffer) => {
          chunks.push(chunk);
          size += chunk.length;
          if (size >= maxBytes) {
            finish();
            response.destroy();
          }
        });
        response.on("end", finish);
        response.on("error", reject);
      },
    );
    request.on("error", reject);
    request.end();
  });
}

export async function safeFetch(address: string, options: Options): Promise<Fetched> {
  let url = new URL(address);
  for (let redirects = 0; redirects <= maximumRedirects; redirects++) {
    const isWeb = url.protocol === "https:" || url.protocol === "http:";
    // Node skips the lookup for a bare IP address, so those are refused here.
    if (!isWeb || url.username || url.password || isIP(url.hostname.replace(/^\[|\]$/g, "")) || (url.port && !options.anyPort)) throw new FetchError("address");
    let answer;
    try {
      answer = await requestOnce(url, options);
    } catch (error) {
      if (error instanceof FetchError) throw error;
      throw new FetchError(options.signal.aborted ? "timeout" : "unreachable");
    }
    const next = answer.headers.location;
    if (answer.status < 300 || answer.status > 399 || !next) return { ...answer, url: url.href, redirects };
    try {
      url = new URL(next, url);
    } catch {
      throw new FetchError("unreachable");
    }
  }
  throw new FetchError("redirects");
}
