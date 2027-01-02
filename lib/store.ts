import { access, appendFile, constants, mkdir, readdir, readFile, rm } from "node:fs/promises";
import path from "node:path";
import { leadRetentionMonths } from "../config/facts.ts";

/**
 * Leads are saved as one JSON record per line in LEADS_DIR, with one file for each day, so an
 * old day can be deleted without touching the file that is being written. The folder must sit
 * on a disk that survives a restart and outside the public web folder.
 */
function directory() {
  const dir = process.env.LEADS_DIR;
  if (!dir) throw new Error("LEADS_DIR is not set");
  // Hostinger replaces both folders with every new version of the site.
  if (/(^|\/)(hbuilds|public_html)(\/|$)/.test(path.resolve(dir))) throw new Error("LEADS_DIR is in a folder that is replaced with every new version");
  return dir;
}

/** Fails when leads could not be saved, so the log says so before a visitor finds out. */
export async function checkFolder() {
  const dir = directory();
  await mkdir(dir, { recursive: true, mode: 0o700 });
  await access(dir, constants.W_OK);
}

const day = (date: Date) => date.toISOString().slice(0, 10);

export async function saveRecord(file: "leads" | "subscribers", record: Record<string, unknown>) {
  const dir = directory();
  const name = file === "leads" ? `leads-${day(new Date())}.jsonl` : `${file}.jsonl`;
  await mkdir(dir, { recursive: true, mode: 0o700 });
  await appendFile(path.join(dir, name), `${JSON.stringify(record)}\n`, { mode: 0o600 });
}

/** Deletes the days that are older than the privacy policy allows. Returns the names of the deleted files. */
export async function deleteOldLeads(now = new Date()): Promise<string[]> {
  const limit = new Date(now);
  limit.setUTCMonth(limit.getUTCMonth() - leadRetentionMonths);
  const oldest = `leads-${day(limit)}.jsonl`;
  const names = await readdir(directory()).catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return [];
    throw error;
  });
  const old = names.filter((name) => /^leads-\d{4}-\d{2}-\d{2}\.jsonl$/.test(name) && name < oldest);
  for (const name of old) await rm(path.join(directory(), name), { force: true });
  return old;
}

export async function isSubscribed(email: string) {
  try {
    const text = await readFile(path.join(directory(), "subscribers.jsonl"), "utf8");
    // Compared as text, so one damaged line cannot stop every new sign-up.
    return text.split("\n").some((line) => line.includes(`"email":${JSON.stringify(email)}`) && line.includes('"type":"active"'));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return false;
    throw error;
  }
}
