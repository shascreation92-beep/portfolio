import assert from "node:assert/strict";
import { mkdtemp, readdir, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { deleteOldLeads, isSubscribed, saveRecord } from "../lib/store.ts";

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

test("finds a subscriber, also when another line in the file is damaged", async () => {
  process.env.LEADS_DIR = await mkdtemp(path.join(tmpdir(), "leads-"));
  assert.equal(await isSubscribed("a@example.com"), false);
  await writeFile(path.join(process.env.LEADS_DIR, "subscribers.jsonl"), '{"type":"act\n');
  await saveRecord("subscribers", { type: "active", email: "a@example.com" });
  assert.equal(await isSubscribed("a@example.com"), true);
  assert.equal(await isSubscribed("aa@example.com"), false);
});

test("only the owner of the server can read the saved leads", async () => {
  const dir = path.join(await mkdtemp(path.join(tmpdir(), "leads-")), "new");
  process.env.LEADS_DIR = dir;
  await saveRecord("leads", { id: "1" });
  assert.equal((await stat(dir)).mode & 0o077, 0);
  for (const name of await readdir(dir)) assert.equal((await stat(path.join(dir, name))).mode & 0o077, 0);
});
