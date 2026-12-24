import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(`../src/${path}`, import.meta.url), "utf8");

test("every page names its own canonical address", async () => {
  for (const [file, path] of [["app/page.tsx", '"/"'], ["app/essays/page.tsx", '"/essays"'], ["app/videos/page.tsx", '"/videos"'], ["app/tweets/page.tsx", '"/tweets"'], ["app/essays/[slug]/page.tsx", "`/essays/${essay.slug}`"]]) {
    assert.ok((await read(file)).includes(`canonical: ${path}`), file);
  }
});

test("the home title and description fit a search result", async () => {
  const site = await read("lib/constants.ts");
  const title = site.match(/title: "([^"]+)"/)[1];
  const description = site.match(/description:\s+"([^"]+)"/)[1];
  assert.ok(title.length <= 60, title);
  assert.ok(description.length <= 155, String(description.length));
});

test("FootballGPT links carry our tag, and the menu never wraps", async () => {
  assert.ok((await read("app/essays/[slug]/page.tsx")).includes('footballGptLink("essay")'));
  assert.ok((await read("data/credentials.ts")).includes('footballGptLink("work")'));
  assert.equal((await read("components/nav.tsx")).match(/whitespace-nowrap/g).length, 5);
});
