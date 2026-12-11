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

test("renders Physics & Human Biology homepage without Mathematics or unused Geist preloads", async () => {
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
  assert.match(html, /AI Science Frontiers — Physics &amp; Human Biology|AI Science Frontiers — Physics & Human Biology/);
  assert.match(html, /Where AI meets/);
  assert.match(html, /Frontier map/);
  assert.match(html, /AI systems by frontier/);
  assert.match(html, /Two frontiers, one standard\./);
  assert.match(html, /Recent updates/);
  assert.match(html, /December 11, 2026/);
  assert.match(html, /href="#physics"/);
  assert.match(html, /href="#human-biology"/);
  assert.match(html, /href="\/simplechess"/);
  assert.doesNotMatch(html, /href="#mathematics"/);
  assert.doesNotMatch(html, />Mathematics</);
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
  assert.equal(data.latestReviewIsoDate, "2026-12-11");
  assert.equal(data.latestReviewDate, "December 11, 2026");
  assert.equal(typeof data.commit, "string");
  assert.ok(data.commit.length > 0);
  assert.equal(typeof data.buildTime, "string");
  assert.ok(data.buildTime.length > 0);
});
