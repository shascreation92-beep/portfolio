/**
 * Counts recent sends per address in memory only. Nothing is written to disk or logs,
 * and entries are dropped as soon as the window has passed.
 */
const windowMs = 10 * 60 * 1000;
const maximumSends = 8;
const recent = new Map<string, number[]>();

export function tooManySends(key: string, now = Date.now()) {
  for (const [other, times] of recent) {
    const kept = times.filter((time) => now - time < windowMs);
    if (kept.length > 0) recent.set(other, kept);
    else recent.delete(other);
  }
  const times = recent.get(key) ?? [];
  if (times.length >= maximumSends) return true;
  recent.set(key, [...times, now]);
  return false;
}
