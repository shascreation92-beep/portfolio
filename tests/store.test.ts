import assert from "node:assert/strict";
import { mkdtemp, readdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { deleteOldLeads, saveRecord } from "../lib/store.ts";

test("form messages older than 12 months are deleted and nothing else is", async () => {
  const dir = await mkdtemp(path.join(tmpdir(), "leads-"));
  process.env.LEADS_DIR = dir;
  for (const name of ["leads-2026-03-14.jsonl", "leads-2026-03-15.jsonl", "leads-2027-03-15.jsonl", "subscribers.jsonl", "notes.txt"]) {
    await writeFile(path.join(dir, name), "{}\n");
  }
  assert.deepEqual(await deleteOldLeads(new Date("2027-03-15T10:00:00Z")), ["leads-2026-03-14.jsonl"]);
  assert.deepEqual((await readdir(dir)).sort(), ["leads-2026-03-15.jsonl", "leads-2027-03-15.jsonl", "notes.txt", "subscribers.jsonl"]);
});

test("a lead goes into the file of its day", async () => {
  const dir = await mkdtemp(path.join(tmpdir(), "leads-"));
  process.env.LEADS_DIR = dir;
  await saveRecord("leads", { id: "1" });
  assert.deepEqual(await readdir(dir), [`leads-${new Date().toISOString().slice(0, 10)}.jsonl`]);
});

test("a missing folder is not an error", async () => {
  process.env.LEADS_DIR = path.join(tmpdir(), "no-such-folder-for-leads");
  assert.deepEqual(await deleteOldLeads(), []);
});

test("refuses a folder that Hostinger replaces with every version", async () => {
  const before = process.env.LEADS_DIR;
  process.env.LEADS_DIR = "/home/u1/domains/example.com/public_html/leads";
  await assert.rejects(saveRecord("leads", { name: "Test" }), /replaced with every new version/);
  process.env.LEADS_DIR = before;
});
