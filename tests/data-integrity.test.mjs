import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const arrayBounds = [
  [
    "physicsEstablishedResults",
    "const physicsEstablishedResults: Result[] = [",
    "const physicsEmergingResults: Result[] = [",
  ],
  [
    "physicsEmergingResults",
    "const physicsEmergingResults: Result[] = [",
    "const biologyEstablishedResults: Result[] = [",
  ],
  [
    "biologyEstablishedResults",
    "const biologyEstablishedResults: Result[] = [",
    "const biologyEmergingResults: Result[] = [",
  ],
  [
    "biologyEmergingResults",
    "const biologyEmergingResults: Result[] = [",
    "const researchAreas = [",
  ],
];

function resultId(title) {
  return `result-${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;
}

test("research entries have valid dates, HTTPS sources, and unique titles/IDs", async () => {
  const source = await readFile(
    new URL("../app/page.tsx", import.meta.url),
    "utf8",
  );

  assert.equal(
    source.includes("establishedResults:"),
    false,
    "Mathematics establishedResults array must be removed",
  );
  assert.equal(
    source.includes('href="#mathematics"'),
    false,
    "Mathematics navigation link must be removed",
  );

  let total = 0;
  const seenTitles = new Map();
  const seenIds = new Map();

  for (const [name, startTok, endTok] of arrayBounds) {
    const startIdx = source.indexOf(startTok);
    const endIdx = source.indexOf(endTok);
    assert.ok(startIdx !== -1, `Missing array start for ${name}`);
    assert.ok(endIdx > startIdx, `Missing array end for ${name}`);

    const chunk = source.slice(startIdx, endIdx);
    const titles = [...chunk.matchAll(/"?title"?\s*:\s*"([^"]+)"/g)].map(
      (m) => m[1],
    );
    const isoDates = [
      ...chunk.matchAll(/(?<!added)"?isoDate"?\s*:\s*"([^"]+)"/g),
    ].map((m) => m[1]);
    const addedIsoDates = [
      ...chunk.matchAll(/"?addedIsoDate"?\s*:\s*"([^"]+)"/g),
    ].map((m) => m[1]);
    const sources = [...chunk.matchAll(/"?source"?\s*:\s*"([^"]+)"/g)].map(
      (m) => m[1],
    );

    assert.equal(
      titles.length,
      isoDates.length,
      `${name}: title count must match isoDate count`,
    );
    assert.equal(
      titles.length,
      sources.length,
      `${name}: title count must match source count`,
    );

    for (const d of isoDates) {
      assert.match(d, /^\d{4}-\d{2}-\d{2}$/, `${name}: invalid isoDate ${d}`);
    }
    for (const d of addedIsoDates) {
      assert.match(
        d,
        /^\d{4}-\d{2}-\d{2}$/,
        `${name}: invalid addedIsoDate ${d}`,
      );
    }
    for (const url of sources) {
      assert.ok(
        url.startsWith("https://"),
        `${name}: source URL must use https:// (${url})`,
      );
    }
    for (const title of titles) {
      assert.ok(
        !seenTitles.has(title),
        `Duplicate title "${title}" in ${name} and ${seenTitles.get(title)}`,
      );
      seenTitles.set(title, name);

      const id = resultId(title);
      assert.ok(
        !seenIds.has(id),
        `Duplicate resultId "${id}" for "${title}" and "${seenIds.get(id)}"`,
      );
      seenIds.set(id, title);
    }

    total += titles.length;
  }

  assert.ok(total >= 66, `Expected at least 66 entries, found ${total}`);
});

test("SimpleChess static entry points remain present", async () => {
  await access(
    new URL("../public/simplechess/index.html", import.meta.url),
  );
  await access(
    new URL("../public/simplechess/stockfish-worker.js", import.meta.url),
  );
});
