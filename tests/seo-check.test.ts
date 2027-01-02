import assert from "node:assert/strict";
import http from "node:http";
import type { AddressInfo } from "node:net";
import { after, before, test } from "node:test";
import { FetchError, isPublicAddress, safeFetch } from "../lib/safe-fetch.ts";
import { checkSite, isBlockedByRobots, readPage } from "../lib/seo-check.ts";

const goodPage = `<!doctype html><html lang="en"><head><title>Oak side tables for small rooms</title><meta name="viewport" content="width=device-width">
<meta name="robots" content="max-image-preview:none"><meta name="description" content="Solid oak side tables."><link rel="canonical" href="/good/"><script type="application/ld+json">{"a":1}</script></head>
<body><svg><title>Icon</title></svg><h1>Oak <b>side</b> tables</h1><img src="a.jpg" alt="Oak table"><p>${"word ".repeat(200)}</p><script>var hidden = "text";</script></body></html>`;
const badPage = `<html><head><title></title><meta name="robots" content="NOINDEX, follow"><script type="application/ld+json">{broken</script></head><body><h1>One</h1><h1>Two</h1><img src="b.jpg"></body></html>`;

let port = 0;
const server = http.createServer((request, response) => {
  const path = request.url ?? "/";
  if (path === "/loop") return void response.writeHead(302, { location: "/loop" }).end();
  if (path === "/inside") return void response.writeHead(302, { location: "http://169.254.169.254/latest/" }).end();
  if (path === "/slow") return;
  if (path === "/endless") {
    response.writeHead(200, { "content-type": "text/html" });
    const timer = setInterval(() => response.write("x".repeat(50_000)), 1);
    return void response.on("close", () => clearInterval(timer));
  }
  if (path === "/robots.txt") return void response.end("User-agent: *\nDisallow: /bad\nSitemap: /map.xml");
  if (path === "/map.xml") return void response.end("<urlset></urlset>");
  response.writeHead(200, { "content-type": "text/html" }).end(path.startsWith("/bad") ? badPage : goodPage);
});
before(async () => {
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  port = (server.address() as AddressInfo).port;
});
after(() => {
  server.closeAllConnections();
  server.close();
});

const local = { userAgent: "test", isAllowed: () => true, anyPort: true };
const at = (path: string) => `http://localhost:${port}${path}`;
const problem = (name: string) => (error: unknown) => error instanceof FetchError && error.problem === name;
const signal = () => AbortSignal.timeout(3000);

test("tells public addresses from private ones", () => {
  for (const address of ["8.8.8.8", "172.32.0.1", "2606:4700::1111"]) assert.equal(isPublicAddress(address), true, address);
  for (const address of ["127.0.0.1", "10.1.2.3", "172.16.0.1", "192.168.1.1", "169.254.169.254", "100.64.0.1", "0.0.0.0", "255.255.255.255", "::1", "::", "fc00::1", "fe80::1", "::ffff:127.0.0.1", "64:ff9b::7f00:1", "2002:7f00:1::", "nonsense"]) {
    assert.equal(isPublicAddress(address), false, address);
  }
});

test("refuses private hosts, bare IP addresses, ports, logins and other protocols", async () => {
  await assert.rejects(safeFetch("http://localhost/", { userAgent: "test", signal: signal() }), problem("private"));
  for (const address of ["http://127.0.0.1/", "http://2130706433/", "http://[::1]/", "http://example.com:8080/", "http://a:b@example.com/", "file:///etc/passwd"]) {
    await assert.rejects(safeFetch(address, { userAgent: "test", signal: signal() }), problem("address"), address);
  }
});

test("checks the address again after a redirect", async () => {
  await assert.rejects(safeFetch(at("/inside"), { ...local, signal: signal() }), problem("address"));
});

test("stops at loops, slow servers and endless pages", async () => {
  await assert.rejects(safeFetch(at("/loop"), { ...local, signal: signal() }), problem("redirects"));
  await assert.rejects(safeFetch(at("/slow"), { ...local, signal: AbortSignal.timeout(150) }), problem("timeout"));
  assert.equal((await safeFetch(at("/endless"), { ...local, signal: signal(), maxBytes: 100_000 })).body.length, 100_000);
});

test("reads the facts of a page", () => {
  const facts = readPage(goodPage);
  assert.deepEqual(facts.titles, ["Oak side tables for small rooms"]);
  assert.deepEqual(facts.h1, ["Oak side tables"]);
  assert.equal(facts.words, 203);
  assert.equal(facts.imagesWithoutAlt, 0);
});

test("reports a good page and a bad page", async () => {
  const good = (await checkSite(at("/good/"), local)).findings;
  assert.deepEqual(good.filter(({ level }) => level !== "fine").map(({ title }) => title), ["The page does not use https"]);
  const bad = (await checkSite(at("/bad"), local)).findings;
  const fixes = bad.filter(({ level }) => level === "fix").map(({ title }) => title);
  for (const title of ["The page tells Google to stay out of results", "robots.txt blocks this page", "No page title", "The page is not set up for phones", "Structured data with an error"]) assert.ok(fixes.includes(title), title);
  assert.ok(bad.some(({ title }) => title === "2 main headings (H1)"));
  assert.ok(bad.some(({ title }) => title === "1 of 1 images have no alt text"));
});

test("follows the robots.txt rules of Google", () => {
  assert.equal(isBlockedByRobots("User-agent: *\nDisallow: /", "/a"), true);
  assert.equal(isBlockedByRobots("User-agent: *\nDisallow:", "/a"), false);
  assert.equal(isBlockedByRobots("User-agent: *\nDisallow: /\nAllow: /a", "/a"), false);
  assert.equal(isBlockedByRobots("User-agent: *\nDisallow: /\n\nUser-agent: Googlebot\nDisallow: /b", "/a"), false);
  assert.equal(isBlockedByRobots("User-agent: *\nDisallow: /*?sort=", "/c?sort=price"), true);
  assert.equal(isBlockedByRobots("User-agent: *\nDisallow: /*.pdf$", "/file.pdf"), true);
  assert.equal(isBlockedByRobots("User-agent: *\nDisallow: /*.pdf$", "/file.pdf?x"), false);
  assert.equal(isBlockedByRobots("User-agent: *\nDisallow: /a$", "/a/b"), false);
});

test("a hostile robots.txt cannot keep the server busy", async () => {
  const started = performance.now();
  assert.equal(isBlockedByRobots(`${"\n".repeat(400_000)}user-agent: *\ndisallow:${" ".repeat(50_000)}/bad`, "/bad"), true);
  assert.equal(isBlockedByRobots(`user-agent: *\ndisallow: ${"*a".repeat(20_000)}$`, `/${"a".repeat(300)}`), false);
  assert.ok(performance.now() - started < 1000);
});
