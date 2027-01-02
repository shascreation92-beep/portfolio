/**
 * Counts recent sends per address in memory only. Nothing is written to disk or logs,
 * and entries are dropped as soon as the window has passed.
 * A visitor can fake the address, so all sends of one kind together have a limit too.
 */
const windowMs = 10 * 60 * 1000;
const maximumSends = 8;
const maximumTogether = 150;
const recent = new Map<string, number[]>();

/** The key is the kind of send and the address, with a space between them. */
export function tooManySends(key: string, now = Date.now()) {
  for (const [other, times] of recent) {
    const kept = times.filter((time) => now - time < windowMs);
    if (kept.length > 0) recent.set(other, kept);
    else recent.delete(other);
  }
  const times = recent.get(key) ?? [];
  const kind = `${key.split(" ")[0]} `;
  let together = 0;
  for (const [other, sent] of recent) if (other.startsWith(kind)) together += sent.length;
  if (times.length >= maximumSends || together >= maximumTogether) return true;
  recent.set(key, [...times, now]);
  return false;
}
