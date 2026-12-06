# Manzi Portfolio

> Project #100 - [Manzi's 100 GitHub Projects Roadmap](https://github.com/Manzi-ol)

Manzi's portfolio hub for the 100-project roadmap: a searchable project index by phase and stack, featured builds, live counts and direct GitHub links.

## Features

['Project index with stack tags and phase', 'Search plus phase and tag filters', 'Featured builds with short summaries', 'Live counts by phase computed from the data', 'Direct GitHub links for every project', 'Single-page, no backend required']

## Stack

Next.js 14 (App Router), React 18, plain CSS. All data is local or seeded; no API key is required to run or test.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Test and build

```bash
npm test
npm run build
```

`npm test` runs the pure logic with `node --test`; no browser or server is needed.

## Layout

| File | Purpose |
|------|---------|
| `app/page.js` | Interactive page |
| `lib/logic.mjs` | Pure, tested business logic |
| `tests/logic.test.mjs` | Tests |

## How it works

`PROJECTS` is the single source of truth. `filterProjects()` is a pure function used by the search box and chips, and `phaseCounts()` derives the header totals, so the index and the summary always agree.

---

Built by [Manzi](https://github.com/Manzi-ol) - Phase 5: Flagship & Portfolio-Level.
