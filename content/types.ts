import type { ReactNode } from "react";
import type { AnswerId, ClaimId, Currency, ServiceId } from "@/config/facts";
import type { FormId } from "@/lib/forms";
import type { SampleId } from "./samples";
import type { Ui } from "./en/ui";

export interface Question {
  q: string;
  /** The answer, or a function of a fact that Faizan still has to supply. */
  a: string | { needs: AnswerId; text: (value: string) => string };
  /** Set when the answer makes a promise Faizan must confirm first. */
  claim?: ClaimId;
}

export type Block =
  /** Set ready to false to keep a section off the live site until the facts behind it are supplied. */
  | { kind: "prose"; heading: string; body: ReactNode; ready?: boolean }
  | { kind: "links"; heading: string; intro?: string; items: { title: string; text: string; path: string; price?: ServiceId }[] }
  | { kind: "table"; heading: string; intro?: ReactNode; head: string[]; rows: ReactNode[][]; after?: ReactNode }
  | { kind: "scope"; heading: string; included: string[]; excluded: string[] }
  | { kind: "steps"; heading: string; intro?: string; steps: { when: string; title: string; text: string }[] }
  | { kind: "prices"; heading: string; intro?: string; ids: ServiceId[]; currency: Currency | "both"; after?: ReactNode }
  | { kind: "proof"; heading: string; samples: SampleId[] }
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
  /** Name in the breadcrumb trail. */
  crumb: string;
  /** Page above this one in the breadcrumb trail. The home page is always added. */
  parent?: string;
  answer: ReactNode;
  form?: FormId;
  /** Main button text, if it differs from the form's button. */
  button?: string;
  secondLink?: { label: string; path: string };
  glance?: { title: string; rows: { label: string; value: ReactNode; ready?: boolean }[] };
  otherVersion?: { text: string; label: string; path: string };
  blocks: Block[];
  service?: { id: ServiceId; name: string; area: string; currency: Currency };
  article?: { checked: string; sources: { label: string; url: string }[] };
  legalDraft?: boolean;
}

export interface Locale {
  ui: Ui;
  pages: Page[];
}
