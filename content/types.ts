import type { ReactNode } from "react";
import type { AnswerId, ClaimId, Currency, ServiceId } from "@/config/facts";
import type { IconName } from "@/components/Icon";
import type { CheckQuestion } from "@/components/SelfCheck";
import type { AddedServiceId, FormId } from "@/lib/forms";
import type { CatalogId, ExtraId } from "./en/catalog";
import type { Result } from "@/lib/result";
import type { SampleId } from "./samples";
import type { Ui } from "./en/ui";

export interface Question {
  q: string;
  /** The answer, or a function of a fact that Faizan still has to supply. */
  a: string | { needs: AnswerId; text: (value: string) => string };
  /** Set when the answer makes a promise Faizan must confirm first. */
  claim?: ClaimId;
}

/** Text that may wait for a fact or a promise. It stays off the live site until then. */
export type Gated = string | { text: string | ((value: string) => string); needs?: AnswerId; claim?: ClaimId };

export interface DirectoryGroup {
  id: string;
  title: string;
  icon?: IconName;
  text?: string;
  items: { title: string; text: string; path: string }[];
}

/** Shows the groups as cards that open their list below the row. */
export interface DirectoryCards {
  /** What the number on a card counts: one, and more than one. */
  unit: [string, string];
  /** A last card that leads to another page. */
  extra: { title: string; text: string; icon: IconName; path: string; count: number; unit: string };
}

export type Block =
  /** Set ready to false to keep a section off the live site until the facts behind it are supplied. */
  | { kind: "prose"; heading: string; /** Lets other pages link to this section. */ id?: string; body: ReactNode; ready?: boolean }
  | { kind: "links"; heading: string; intro?: string; /** Six cards of different sizes, the first one big. */ mosaic?: boolean; /** No pictures, for lists where only some pages have one. */ plain?: boolean; items: { title: string; text: string; path: string; icon: IconName; price?: ServiceId }[] }
  | {
      kind: "cards";
      heading: string;
      /** Lets other pages link to this section. */
      id?: string;
      intro?: string;
      items: { title: string; text: string; icon: IconName; id?: string; path?: string; points?: string[]; tools?: string[] }[];
    }
  /** Names from config/facts.ts. The live site shows confirmed ones only. */
  | { kind: "brands"; heading: string; intro: string }
  | { kind: "table"; heading: string; intro?: ReactNode; head: string[]; rows: ReactNode[][]; after?: ReactNode }
  | { kind: "scope"; heading: string; included: Gated[]; excluded: string[] }
  /** A short price list, with the remaining services as plain links under it. */
  | {
      kind: "jobs";
      heading: string;
      intro: string;
      items: { title: string; text: string; path: string; price?: ServiceId }[];
      also?: { label: string; items: { title: string; path: string }[] };
    }
  /** Set picture to the path of a page to show that page's picture beside the steps. */
  | { kind: "steps"; heading: string; intro?: string; picture?: string; steps: { when?: string; title: string; text: Gated }[] }
  /** Cards for services, by id. Drafts are left out of the live site. */
  | { kind: "services"; heading: string; intro?: string; ids: CatalogId[] }
  /** Problems in the buyer's words, each with a link to the page that solves it. */
  | { kind: "problems"; heading: string; intro?: string }
  | { kind: "quote"; heading: string; id: AddedServiceId; dependsOn: string; read?: { label: string; path: string }[]; context?: { text: string; source: { label: string; url: string } } }
  /** Smaller services without a page. Drafts are left out of the live site. */
  | { kind: "extras"; heading: string; intro?: string; ids: ExtraId[] }
  /** A long list of links in groups, with a filter. Links to drafts show in the preview only. */
  | { kind: "directory"; heading: string; intro?: string; filter: string; cards?: DirectoryCards; groups: DirectoryGroup[] }
  /** A calculator or generator from lib/tool-specs.ts, by id. */
  | { kind: "tool"; heading: string; intro: string; id: string }
  | { kind: "speed-checker"; heading: string; intro: string }
  | { kind: "calculator"; heading: string; intro: string }
  | { kind: "seo-checker"; heading: string; intro: string }
  | { kind: "self-check"; heading: string; intro: string; items: CheckQuestion[] }
  | { kind: "prices"; heading: string; intro?: string; ids: ServiceId[]; currency: Currency | "both"; after?: ReactNode }
  | { kind: "proof"; heading: string; samples: SampleId[] }
  /** One client result. Null shows an empty sample in the preview and nothing on the live site. */
  | { kind: "result"; heading: string; result: Result | null }
  /** Short row of links. Drafts are left out of the live site. */
  | { kind: "related"; heading: string; paths: { label: string; path: string }[] }
  | { kind: "downloads"; heading: string; items: { title: string; text: string; file: string; use: { label: string; path: string } }[] }
  | { kind: "faq"; heading: string; items: Question[] };

export interface Page {
  path: string;
  /** Value for <html lang>. */
  lang: string;
  /** Pages that are true versions of each other share a group and link to each other. */
  versions?: { group: string; hreflang: string; isDefault?: boolean };
  title: string;
  description: string;
  h1: string;
  /** Words of the H1 that carry the gradient. The last words are used when this is left out. */
  h1Phrase?: string;
  /** Name in the breadcrumb trail. */
  crumb: string;
  /** Page above this one in the breadcrumb trail. The home page is always added. */
  parent?: string;
  answer: ReactNode;
  form?: FormId;
  /** Puts the form in the first screen, with a short call to action at the end of the page. */
  formFirst?: boolean;
  /** Short line above the H1. */
  tagline?: string;
  /** Row of names under the first screen. */
  strip?: { label: string; names: string[] };
  /** Main button text, if it differs from the form's button. */
  button?: string;
  secondLink?: { label: string; path: string };
  glance?: { title: string; rows: { label: string; value: ReactNode; ready?: boolean }[] };
  otherVersion?: { text: string; label: string; path: string };
  blocks: Block[];
  /** Set covers for a service that has no entry in config/facts.ts. */
  service?: { name: string; area: string } & ({ id: ServiceId; currency: Currency } | { id: AddedServiceId; covers: string });
  /** A second part of the opening answer that waits for a promise. */
  answerMore?: Gated;
  /** reviewed: the day the founder read the full text. Left out while a change is still unread. */
  article?: { checked: string; reviewed?: string; sources: { label: string; url: string }[] };
  legalDraft?: boolean;
  /** What a draft needs before it can go live, if that is more than a yes. */
  needs?: string;
}

export interface Locale {
  ui: Ui;
  pages: Page[];
}
