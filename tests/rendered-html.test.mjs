import assert from "node:assert/strict";
import test from "node:test";

async function getWorker() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker;
}

const mockEnv = {
  ASSETS: {
    fetch: async () => new Response("Not found", { status: 404 }),
  },
};

const mockCtx = {
  waitUntil() {},
  passThroughOnException() {},
};

test("renders homepage without development meta or unused Geist font preloads", async () => {
  const worker = await getWorker();
  const response = await worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    mockEnv,
    mockCtx,
  );

  assert.equal(response.status, 200);
  assert.match(
    response.headers.get("content-type") ?? "",
    /^text\/html\b/i,
  );

  const html = await response.text();
  assert.match(html, /AI Research Frontiers/);
  assert.match(html, /Recent updates/);
  assert.match(html, /November 26, 2026/);
  assert.match(html, /href="\/simplechess"/);
  assert.doesNotMatch(html, /codex-preview/i);
  assert.doesNotMatch(html, /_vinext_fonts\/geist/i);
});

test("exposes /api/version with latest review date and build metadata", async () => {
  const worker = await getWorker();
  const response = await worker.fetch(
    new Request("http://localhost/api/version", {
      headers: { accept: "application/json" },
    }),
    mockEnv,
    mockCtx,
  );

  assert.equal(response.status, 200);
  assert.match(
    response.headers.get("content-type") ?? "",
    /^application\/json\b/i,
  );

  const data = await response.json();
  assert.equal(data.latestReviewIsoDate, "2026-11-26");
  assert.equal(data.latestReviewDate, "November 26, 2026");
  assert.equal(typeof data.commit, "string");
  assert.ok(data.commit.length > 0);
  assert.equal(typeof data.buildTime, "string");
  assert.ok(data.buildTime.length > 0);
});
