import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(`../src/${path}`, import.meta.url), "utf8");

test("every inner page has its own share card, with a picture and its own address", async () => {
  for (const page of ["essays", "tweets", "videos"]) {
    assert.match(await read(`app/${page}/page.tsx`), new RegExp(`\\.\\.\\.shareCard\\(".+ \\| Kevin Middleton", description, "/${page}"\\)`), page);
  }
  assert.ok((await read("app/essays/[slug]/page.tsx")).includes("shareCard(essay.title, essay.excerpt, `/essays/${essay.slug}`)"));
  const share = await read("lib/share.ts");
  assert.ok(share.includes('url: "/opengraph-image"') && share.includes("url: path"));
});

test("the video page does not call Shorts long-form", async () => {
  assert.doesNotMatch(await read("app/videos/page.tsx"), /long-?form/i);
});

test("the Skool group has the name it shows on Skool", async () => {
  const footer = await read("components/footer.tsx");
  const list = await read("data/credentials.ts");
  assert.doesNotMatch(footer + list, /360TFT Skool/);
  assert.ok(footer.includes('label: "Football Coaching Directory", href: "https://www.skool.com/360tft-7374"'));
  const names = [...list.matchAll(/^    name: "(.+)",$/gm)].map((m) => m[1]);
  assert.equal(new Set(names).size, names.length, "each name in the list is different");
});
