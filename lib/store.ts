import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";

/**
 * Leads are saved as one JSON record per line in LEADS_DIR. The folder must sit on a disk
 * that survives a restart and outside the public web folder.
 */
function directory() {
  const dir = process.env.LEADS_DIR;
  if (!dir) throw new Error("LEADS_DIR is not set");
  return dir;
}

export async function saveRecord(file: "leads" | "subscribers", record: Record<string, unknown>) {
  const dir = directory();
  await mkdir(dir, { recursive: true, mode: 0o700 });
  await appendFile(path.join(dir, `${file}.jsonl`), `${JSON.stringify(record)}\n`, { mode: 0o600 });
}

export async function isSubscribed(email: string) {
  try {
    const text = await readFile(path.join(directory(), "subscribers.jsonl"), "utf8");
    return text.split("\n").some((line) => line && JSON.parse(line).email === email && JSON.parse(line).type === "active");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return false;
    throw error;
  }
}
