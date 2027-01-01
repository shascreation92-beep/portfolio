import type { ToolField, ToolSpec } from "./tool-form.ts";

const field = (id: string, label: string, type: ToolField["type"], start = "", more: Partial<ToolField> = {}): ToolField => ({ id, label, type, start, ...more });
const lines = (text: string) => text.split("\n").map((line) => line.trim()).filter(Boolean);

function webAddress(text: string): URL | null {
  try {
    const url = new URL(text.trim());
    return /^https?:$/.test(url.protocol) && url.hostname.includes(".") ? url : null;
  } catch {
    return null;
  }
}

const escapeXml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/** Drops empty values, so the code never holds an empty property. */
function clean(value: unknown): unknown {
  if (Array.isArray(value)) {
    const items = value.map(clean).filter((item) => item !== undefined);
    return items.length > 0 ? items : undefined;
  }
  if (value && typeof value === "object") {
    const entries = Object.entries(value).map(([key, item]) => [key, clean(item)] as const).filter(([, item]) => item !== undefined);
    return entries.some(([key]) => key !== "@type") ? Object.fromEntries(entries) : undefined;
  }
  return value === "" ? undefined : value;
}

const kind = (...is: string[]) => ({ only: { field: "type", is } });

export const schemaGenerator: ToolSpec = {
  id: "schema",
  fields: [
    field("type", "What is on the page?", "select", "LocalBusiness", {
      options: [
        { value: "LocalBusiness", label: "A local business" },
        { value: "Organization", label: "A company without a shop or office to visit" },
        { value: "Product", label: "A product" },
        { value: "Article", label: "An article" },
        { value: "BreadcrumbList", label: "A breadcrumb trail" },
      ],
    }),
    field("name", "Name", "text", "Example Plumbing", kind("LocalBusiness", "Organization", "Product")),
    field("url", "Page address", "url", "https://example.com/", kind("LocalBusiness", "Organization", "Product", "Article")),
    field("image", "Picture or logo address", "url", "", kind("LocalBusiness", "Organization", "Product", "Article")),
    field("phone", "Phone, with country code", "text", "", kind("LocalBusiness", "Organization")),
    field("street", "Street and number", "text", "", kind("LocalBusiness")),
    field("city", "City", "text", "", kind("LocalBusiness")),
    field("region", "State or region", "text", "", kind("LocalBusiness")),
    field("postcode", "ZIP or postcode", "text", "", kind("LocalBusiness")),
    field("country", "Country code, such as US", "text", "", kind("LocalBusiness")),
    field("hours", "Opening hours, one per line", "textarea", "Mo-Fr 09:00-17:00", { hint: "Write them like Mo-Fr 09:00-17:00.", ...kind("LocalBusiness") }),
    field("profiles", "Your social profiles, one address per line", "textarea", "", kind("LocalBusiness", "Organization")),
    field("description", "Short description", "textarea", "", kind("Product")),
    field("brand", "Brand", "text", "", kind("Product")),
    field("sku", "SKU", "text", "", kind("Product")),
    field("price", "Price, as shown on the page", "text", "", kind("Product")),
    field("currency", "Currency code", "text", "USD", kind("Product")),
    field("stock", "In stock?", "select", "InStock", { options: [{ value: "InStock", label: "Yes" }, { value: "OutOfStock", label: "No" }, { value: "PreOrder", label: "Pre-order" }], ...kind("Product") }),
    field("headline", "Headline", "text", "", kind("Article")),
    field("author", "Author", "text", "", kind("Article")),
    field("published", "First published, as year-month-day", "text", "", kind("Article")),
    field("modified", "Last changed, as year-month-day", "text", "", kind("Article")),
    field("trail", "One step per line: name, then the address", "textarea", "Home https://example.com/\nShoes https://example.com/shoes/", kind("BreadcrumbList")),
  ],
  run(v) {
    for (const key of ["url", "image"]) {
      if (v[key] && v.type !== "BreadcrumbList" && !webAddress(v[key])) return { error: "Write full addresses that start with https://." };
    }
    let data: Record<string, unknown>;
    if (v.type === "BreadcrumbList") {
      const steps = lines(v.trail).map((line) => /^(.+?)\s+(https?:\/\/\S+)$/.exec(line));
      if (steps.length === 0 || steps.some((step) => !step || !webAddress(step[2]))) return { error: "Each line needs a name, a space and a full address." };
      data = { "@type": "BreadcrumbList", itemListElement: steps.map((step, index) => ({ "@type": "ListItem", position: index + 1, name: step![1], item: step![2] })) };
    } else if (v.type === "Article") {
      if (!v.headline) return { error: "An article needs a headline." };
      if ([v.published, v.modified].some((date) => date && !/^\d{4}-\d{2}-\d{2}$/.test(date))) return { error: "Write dates like 2027-01-31." };
      data = { "@type": "Article", headline: v.headline, mainEntityOfPage: v.url, image: v.image, author: { "@type": "Person", name: v.author }, datePublished: v.published, dateModified: v.modified };
    } else if (v.type === "Product") {
      if (!v.name) return { error: "Please fill in the name." };
      if (v.price && !/^\d+(\.\d+)?$/.test(v.price)) return { error: "Write the price as a plain number, such as 49.00." };
      data = {
        "@type": "Product", name: v.name, url: v.url, image: v.image, description: v.description, sku: v.sku, brand: { "@type": "Brand", name: v.brand },
        offers: v.price ? { "@type": "Offer", price: v.price, priceCurrency: v.currency.toUpperCase(), availability: `https://schema.org/${v.stock}`, url: v.url } : undefined,
      };
    } else {
      if (!v.name) return { error: "Please fill in the name." };
      data = { "@type": v.type, name: v.name, url: v.url, [v.type === "Organization" ? "logo" : "image"]: v.image, telephone: v.phone, sameAs: lines(v.profiles) };
      if (v.type === "LocalBusiness") {
        data.address = { "@type": "PostalAddress", streetAddress: v.street, addressLocality: v.city, addressRegion: v.region, postalCode: v.postcode, addressCountry: v.country.toUpperCase() };
        data.openingHours = lines(v.hours);
      }
    }
    const notes = ["Describe only what a visitor can see on the page. Then test the code in Google's Rich Results Test."];
    if (v.type === "LocalBusiness" && !v.street) notes.push("Google asks for an address for a local business. Without one, choose the company option.");
    if (v.type === "Product" && !v.price) notes.push("Google needs a price, a review or a rating before it can show extra product details.");
    const json = JSON.stringify(clean({ "@context": "https://schema.org", ...data }), null, 2).replace(/</g, "\\u003c");
    return { output: `<script type="application/ld+json">\n${json}\n</` + "script>", notes };
  },
};

export const metaGenerator: ToolSpec = {
  id: "meta-tags",
  fields: [
    field("title", "Page title", "text", "Emergency Plumber in Austin - Example Plumbing"),
    field("description", "Description", "textarea", "A plumber at your door in Austin, day and night. See prices for common repairs and call for a time."),
    field("url", "Page address", "url", "https://example.com/emergency-plumber/"),
    field("image", "Picture for shared links", "url", "", { hint: "1200 by 630 pixels works on most networks." }),
    field("hide", "Keep this page out of search results", "check"),
  ],
  run(v) {
    const title = v.title.trim();
    const description = v.description.trim().replace(/\s+/g, " ");
    if (!title) return { error: "A page needs a title." };
    if ((v.url && !webAddress(v.url)) || (v.image && !webAddress(v.image))) return { error: "Write full addresses that start with https://." };
    const safe = escapeXml;
    const tags = [
      `<title>${safe(title)}</title>`,
      description && `<meta name="description" content="${safe(description)}">`,
      v.hide ? '<meta name="robots" content="noindex">' : v.url && `<link rel="canonical" href="${safe(v.url)}">`,
      `<meta property="og:title" content="${safe(title)}">`,
      description && `<meta property="og:description" content="${safe(description)}">`,
      v.url && `<meta property="og:url" content="${safe(v.url)}">`,
      v.image && `<meta property="og:image" content="${safe(v.image)}">`,
      v.image && '<meta name="twitter:card" content="summary_large_image">',
    ].filter(Boolean);
    return {
      rows: [
        ["Title", `${title.length} characters${title.length > 60 ? ", may be cut off" : title.length < 25 ? ", room for more" : ""}`],
        ["Description", `${description.length} characters${description.length > 155 ? ", may be cut off" : description.length < 70 ? ", room for more" : ""}`],
      ],
      output: tags.join("\n"),
      notes: [
        "Google cuts by width, not by a fixed number of characters, and sometimes writes its own title or description.",
        ...(v.hide ? ["This page will drop out of search. Do not use it on a page that should be found."] : []),
      ],
    };
  },
};

const aiSearchBots = ["OAI-SearchBot", "PerplexityBot"];
const aiTrainingBots = ["GPTBot", "Google-Extended", "CCBot"];

export const robotsGenerator: ToolSpec = {
  id: "robots",
  fields: [
    field("platform", "What does the site run on?", "select", "other", {
      options: [
        { value: "other", label: "Something else, or my own code" },
        { value: "wordpress", label: "WordPress" },
        { value: "shopify", label: "Shopify" },
      ],
    }),
    field("block", "Paths to keep crawlers out of, one per line", "textarea", "/cart/\n/search/"),
    field("training", "Ask AI companies not to train on my pages", "check"),
    field("ai", "Keep my pages out of ChatGPT and Perplexity search", "check", "", { hint: "Most businesses should leave this off." }),
    field("sitemap", "Sitemap address", "url", "https://example.com/sitemap.xml"),
  ],
  run(v) {
    if (v.sitemap && !webAddress(v.sitemap)) return { error: "Write the full sitemap address, starting with https://." };
    const blocked = lines(v.block);
    if (blocked.some((path) => !path.startsWith("/"))) return { error: "Each path starts with a slash, such as /cart/." };
    const groups = [["User-agent: *", ...(v.platform === "wordpress" ? ["Disallow: /wp-admin/", "Allow: /wp-admin/admin-ajax.php"] : []), ...blocked.map((path) => `Disallow: ${path}`)]];
    if (groups[0].length === 1) groups[0].push("Disallow:");
    const stop = (bots: string[]) => groups.push([...bots.map((bot) => `User-agent: ${bot}`), "Disallow: /"]);
    if (v.training) stop(aiTrainingBots);
    if (v.ai) stop(aiSearchBots);
    const notes = [
      "This file asks crawlers to stay out. It does not hide a page. To keep a page out of Google, use noindex and let Google read the page.",
    ];
    if (v.platform === "shopify") notes.push("Shopify writes this file for you. Change it only through robots.txt.liquid, and keep the standard rules.");
    if (blocked.includes("/")) notes.unshift("Careful: a single slash blocks the whole site.");
    if (v.ai) notes.push("With this on, those tools may stop showing your pages in their search answers.");
    return { output: [...groups.map((group) => group.join("\n")), ...(v.sitemap ? [`Sitemap: ${v.sitemap}`] : [])].join("\n\n") + "\n", notes };
  },
};

const maxAddresses = 50_000;

export const sitemapGenerator: ToolSpec = {
  id: "sitemap",
  fields: [
    field("urls", "Page addresses, one per line", "textarea", "https://example.com/\nhttps://example.com/services/\nhttps://example.com/contact/"),
    field("date", "Last changed, as year-month-day", "text", "", { hint: "Leave it empty unless the date is true for every page in the list." }),
  ],
  run(v) {
    const given = lines(v.urls);
    if (given.length === 0) return { error: "Paste at least one address." };
    const bad = given.find((line) => !webAddress(line));
    if (bad) return { error: `This is not a full address: ${bad.slice(0, 80)}` };
    if (v.date && !/^\d{4}-\d{2}-\d{2}$/.test(v.date.trim())) return { error: "Write the date like 2027-01-31." };
    const urls = [...new Set(given.map((line) => webAddress(line)!.href))];
    if (urls.length > maxAddresses) return { error: "One sitemap can hold 50,000 addresses. Split the list." };
    const hosts = new Set(urls.map((url) => new URL(url).host));
    const notes = ["List only pages you want in Google: no redirects, no noindex pages, no error pages."];
    if (hosts.size > 1) notes.unshift(`The list mixes ${hosts.size} websites. Make one sitemap for each.`);
    if (urls.length < given.length) notes.push(`${given.length - urls.length} repeated addresses were left out.`);
    const date = v.date.trim() ? `<lastmod>${v.date.trim()}</lastmod>` : "";
    return {
      rows: [["Addresses", String(urls.length)]],
      output: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${escapeXml(url)}</loc>${date}</url>`).join("\n")}\n</urlset>\n`,
      notes,
    };
  },
};

export const generators: ToolSpec[] = [schemaGenerator, metaGenerator, robotsGenerator, sitemapGenerator];

