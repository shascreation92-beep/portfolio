/**
 * Lists what is still missing. Items that block the launch end with an error.
 * Optional items stay hidden on the live site until they are filled in.
 */
import { readFileSync } from "node:fs";
import { answerLabels, answerService, answers, brands, business, claimLabels, claims, contact, services, team } from "../config/facts.ts";
import { site } from "../config/site.ts";
import { added, extras } from "../content/en/catalog.ts";

const blocking: string[] = [];
const optional: string[] = [];
const block = (value: unknown, label: string) => {
  if (!value) blocking.push(label);
};
const need = (value: unknown, label: string) => {
  if (!value) optional.push(label);
};

block(site.domainRegistered, `domain ${site.domain}: register it`);
need(contact.whatsapp, "WhatsApp number");
need(contact.phone, "phone number");
need(contact.email, "business email");
need(contact.bookingUrl, "booking link");
need(business.publicName, "public name");
need(business.publicRole, "public role");
need(business.publicBio, "two or three true sentences about the founder");
need(business.publicProfiles.length, "the founder's own profile links, such as LinkedIn");
need(business.city, "city");
need(business.registeredName, "registered business name");
need(business.privacyAndTermsReviewed, "legal review of the privacy policy and terms");
need(business.socialProfiles.length, "real social profile links");
for (const brand of brands) need(brand.confirmed, `${brand.name}: direct or through another company, and permission to name it`);
need(team.length, "team members who agreed to be shown");
for (const service of Object.values(services)) {
  block(service.deliverable, `${service.name}: confirm you can deliver the scope and timeline on the page`);
  need(service.priceConfirmed, `${service.name}: confirm the price ($${service.usd} / £${service.gbp})`);
}
for (const [id, value] of Object.entries(answers)) {
  const service = answerService[id as keyof typeof answers];
  const waits = id === "otherAdPlatforms" ? extras["other-ad-platforms"].status === "draft" : service && added[service].status === "draft";
  // The privacy policy has to say how long form messages are kept.
  if (!waits) (id === "leadRetention" ? block : need)(value, answerLabels[id as keyof typeof answers]);
}
for (const [id, value] of Object.entries(claims)) need(value, `Confirm: ${claimLabels[id as keyof typeof claims]}`);
for (const name of ["LEADS_DIR", "SMTP_HOST", "LEAD_FROM", "LEAD_TO"]) block(process.env[name], `server setting ${name}`);

// Read as text, because this script cannot load picture files.
const stockPhotos = readFileSync(new URL("../content/images.ts", import.meta.url), "utf8").split("source: \"").length - 1;
need(stockPhotos === 0, `own pictures: ${stockPhotos} stock photos are still in use`);

const drafts = [...Object.values(added), ...Object.values(extras).map((extra) => ({ name: extra.title, status: extra.status }))].filter((item) => item.status === "draft");
if (drafts.length > 0) console.log(`Drafts, not on the live site: ${drafts.map((item) => item.name).join(", ")}\n`);

if (optional.length > 0) console.log(`Optional, hidden until filled in (${optional.length}):\n- ${optional.join("\n- ")}\n`);

if (blocking.length > 0) {
  console.error(`Not ready to go live. ${blocking.length} item(s) block the launch:\n- ${blocking.join("\n- ")}`);
  process.exit(1);
}
console.log("Nothing blocks the launch.");
