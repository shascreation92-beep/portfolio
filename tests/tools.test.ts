import assert from "node:assert/strict";
import { test } from "node:test";
import { calculators } from "../lib/calculators.ts";
import { generators } from "../lib/generators.ts";
import { parseInline, parseMarkdown, parseQuestions, parseTextFile } from "../lib/markdown.ts";
import { readSpeed } from "../lib/speed.ts";
import type { ToolSpec } from "../lib/tool-form.ts";

const startValues = (spec: ToolSpec) => Object.fromEntries(spec.fields.map((field) => [field.id, field.start]));

test("every calculator gives a result for its example numbers", () => {
  for (const spec of calculators) {
    const result = spec.run(startValues(spec));
    assert.equal(result.error, undefined, spec.id);
    assert.ok(result.main, spec.id);
    assert.doesNotMatch(JSON.stringify(result), /NaN|Infinity|undefined/, spec.id);
  }
});

test("calculators ask for numbers again instead of guessing", () => {
  for (const spec of calculators) {
    for (const field of spec.fields.filter(({ type }) => type === "number")) {
      for (const bad of ["", "abc", "-1"]) {
        const result = spec.run({ ...startValues(spec), [field.id]: bad });
        assert.ok(result.error, `${spec.id} accepts "${bad}" for ${field.id}`);
      }
    }
  }
});

test("calculators survive zero in every box", () => {
  for (const spec of calculators) {
    const zeros = Object.fromEntries(spec.fields.map((field) => [field.id, field.type === "number" ? "0" : field.start]));
    assert.doesNotMatch(JSON.stringify(spec.run(zeros)), /NaN|Infinity/, spec.id);
  }
});

test("generators escape text that could break out of the code", () => {
  for (const spec of generators) {
    const nasty = Object.fromEntries(
      spec.fields.map((field) => [field.id, field.type === "text" || field.type === "textarea" ? `</script><script>alert("1")</script>` : field.type === "url" ? "https://example.com/a?b=1&c=2" : field.start]),
    );
    const { output = "" } = spec.run(nasty);
    assert.doesNotMatch(output, /<script>alert/, spec.id);
  }
});

test("text files turn into sections, lists, tables and links", () => {
  const nodes = parseMarkdown("One **bold** [link](/tools/).\n\n- a\n- b\n\n1. c\n\n| A | B |\n|---|---|\n| 1 | 2 |");
  assert.equal(nodes.length, 4);
  assert.deepEqual(parseInline("see [tools](/tools/)"), ["see ", { link: "/tools/", text: "tools" }]);
  assert.deepEqual(parseQuestions("### Is it free?\nYes.\n\n### Why?\nBecause."), [
    { q: "Is it free?", a: "Yes." },
    { q: "Why?", a: "Because." },
  ]);
  assert.ok(parseTextFile("---\ntitle: A\n---\nIntro\n\n## One\nText"));
});

test("speed answers are read, and a failed test is not shown as a score", () => {
  const report = readSpeed(
    {
      lighthouseResult: {
        finalDisplayedUrl: "https://example.com/",
        categories: { performance: { score: 0.91 } },
        audits: { "largest-contentful-paint": { numericValue: 1800 }, "cumulative-layout-shift": { numericValue: 0.3 } },
      },
    },
    "https://example.com/",
  );
  assert.equal(report?.score, 91);
  assert.deepEqual(report?.lab.map(({ metric, rating }) => [metric, rating]), [["lcp", "good"], ["cls", "poor"]]);
  assert.equal(readSpeed({ lighthouseResult: { runtimeError: { code: "NO_FCP" }, categories: { performance: { score: 0 } } } }, "x"), undefined);
  assert.equal(readSpeed({}, "x"), undefined);
});

