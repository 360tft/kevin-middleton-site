import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import config from "../next.config.ts";

async function headersIn(mode) {
  const before = process.env.NODE_ENV;
  process.env.NODE_ENV = mode;
  try {
    return await config.headers();
  } finally {
    process.env.NODE_ENV = before;
  }
}

test("every page of the built site sends the security headers", async () => {
  const rules = await headersIn("production");
  assert.equal(rules.length, 1);
  assert.equal(rules[0].source, "/:path*");
  const sent = Object.fromEntries(rules[0].headers.map((h) => [h.key, h.value]));
  assert.equal(sent["X-Content-Type-Options"], "nosniff");
  assert.equal(sent["X-Frame-Options"], "DENY");
  assert.equal(sent["Referrer-Policy"], "strict-origin-when-cross-origin");
  assert.match(sent["Strict-Transport-Security"], /^max-age=31536000$/);
  assert.match(sent["Permissions-Policy"], /camera=\(\)/);
  const policy = sent["Content-Security-Policy"];
  for (const part of ["default-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'"]) {
    assert.ok(policy.split("; ").includes(part), part);
  }
  assert.doesNotMatch(policy, /unsafe-eval|\*|http:/);
  assert.equal(config.poweredByHeader, false);
  assert.deepEqual(await headersIn("development"), []);
});

test("every outside picture host is in the picture rule", async () => {
  const policy = (await headersIn("production"))[0].headers.find((h) => h.key === "Content-Security-Policy").value;
  const allowed = policy.split("; ").find((p) => p.startsWith("img-src")).split(" ");
  for (const { hostname } of config.images.remotePatterns) assert.ok(allowed.includes(`https://${hostname}`), hostname);
  const src = new URL("../src/", import.meta.url);
  for (const file of readdirSync(src, { recursive: true }).filter((f) => f.endsWith(".tsx"))) {
    const text = readFileSync(new URL(file.split("/").map(encodeURIComponent).join("/"), src), "utf8");
    for (const [, host] of text.matchAll(/https:\/\/([\w.-]+)\/vi\//g)) assert.ok(allowed.includes(`https://${host}`), `${file}: ${host}`);
  }
});
