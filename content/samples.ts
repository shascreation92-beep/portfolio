/**
 * Placeholders from the "Sample Content" sheet. They show in the preview with a "Sample" label.
 * SampleBlock throws in production, so a sample can never be built into the live site.
 */
export interface Sample {
  isSample: true;
  kind: "review" | "case" | "logos" | "numbers" | "person" | "report";
  text: string;
  needed: string;
}

const sample = (kind: Sample["kind"], text: string, needed: string): Sample => ({ isSample: true, kind, text, needed });

export const samples = {
  "store-review": sample(
    "review",
    "Paste the client's own words here. Ask: what was wrong, what did we do, what changed?",
    "Client name, role, company, a link to the Clutch or Google review, and written permission",
  ),
  "agency-review": sample("review", "Paste the agency owner's own words here.", "Client name, agency, link and written permission"),
  "audit-review": sample("review", "Paste the client's own words here.", "Client name, company, link and written permission"),
  "case-1": sample(
    "case",
    "Problem: [what was wrong]. Work: [3 to 5 tasks]. Result: [number] from [date] to [date].",
    "Company, Search Console screenshot and written permission",
  ),
  "case-2": sample(
    "case",
    "Problem: [what was wrong]. Work: [3 to 5 tasks]. Result: [number] from [date] to [date].",
    "Company, Search Console screenshot and written permission",
  ),
  "service-result": sample(
    "case",
    "Problem: [what was wrong]. Work: [what we did]. Result: [number] from [date] to [date].",
    "One real job for this service, with the client's written permission",
  ),
  logos: sample("logos", "Logo 1, Logo 2, Logo 3, Logo 4", "Logo files and permission to use them"),
  numbers: sample("numbers", "00 stores helped, 00 audits done, since 0000", "Real counts you can prove if asked"),
  person: sample("person", "[Name], [Role]", "Photo, LinkedIn address and the person's agreement"),
  "audit-pages": sample("report", "Summary, Fix list, Collection pages, Product pages, Speed, Next steps", "PDF of an audit of your own site"),
  "agency-report": sample("report", "Client A, Work done, Search clicks, Next month", "The real report layout with no client data"),
} as const satisfies Record<string, Sample>;

export type SampleId = keyof typeof samples;
