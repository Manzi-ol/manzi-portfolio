import test from "node:test";
import assert from "node:assert/strict";
import { PHASES, PROJECTS, STATS, allTags, filterProjects, phaseCounts, repoUrl } from "../lib/logic.mjs";

test("filter by phase", () => {
  const rows = filterProjects(PROJECTS, { phase: "AI-Powered" });
  assert.equal(rows.length, 3);
  assert.ok(rows.every((row) => row.phase === "AI-Powered"));
});

test("filter by tag", () => {
  const rows = filterProjects(PROJECTS, { tag: "django" });
  assert.equal(rows.length, 2);
});

test("search matches name, summary and tags", () => {
  assert.equal(filterProjects(PROJECTS, { q: "gateway" }).length, 1);
  assert.equal(filterProjects(PROJECTS, { q: "clinic" }).length, 1);
  assert.equal(filterProjects(PROJECTS, { q: "nextjs" }).length, 4);
  assert.equal(filterProjects(PROJECTS, { q: "zzz" }).length, 0);
});

test("filters combine", () => {
  assert.equal(filterProjects(PROJECTS, { phase: "Flagship & Portfolio-Level", tag: "nextjs" }).length, 3);
});

test("phase counts add up", () => {
  const counts = phaseCounts(PROJECTS);
  assert.equal(counts.length, PHASES.length);
  assert.equal(counts.reduce((total, row) => total + row.count, 0), PROJECTS.length);
});

test("allTags is sorted and unique", () => {
  const tags = allTags(PROJECTS);
  assert.deepEqual(tags, [...new Set(tags)].sort());
});

test("repoUrl points at the account", () => {
  assert.equal(repoUrl({ name: "quiz-app" }), "https://github.com/Manzi-ol/quiz-app");
});

test("stats advertise one hundred projects", () => {
  assert.equal(STATS.projects, 100);
});
