import { test } from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync, createVerify } from "node:crypto";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { apiPeriods, apiReport, compare, fileReport, isBrand, loadKey, main, parseExport, parsePeriod, periodWarnings, signJwt } from "./gsc-report.mjs";

const csv = (rows) => `query,clicks,impressions,position\n${rows.join("\n")}\n`;
const { privateKey, publicKey } = generateKeyPairSync("rsa", { modulusLength: 2048, privateKeyEncoding: { type: "pkcs8", format: "pem" }, publicKeyEncoding: { type: "spki", format: "pem" } });
const key = { client_email: "reader@example.test", private_key: privateKey };

test("reads repo and Search Console export headers", () => {
  const repo = parseExport('query,impressions,clicks,ctr,avg_position\n"a, b",1,0,0%,4.5\n');
  assert.deepEqual(repo.rows, [{ key: "a, b", clicks: 0, impressions: 1, position: 4.5 }]);
  const google = parseExport('﻿Top pages,Clicks,Impressions,CTR,Position\nhttps://x.test/,2,"1,234",1%,7\n');
  assert.equal(google.dimension, "page");
  assert.equal(google.rows[0].impressions, 1234);
  assert.throws(() => parseExport("a,b\n1,2\n", "f.csv"), /f\.csv: need a query or page column/);
  assert.throws(() => parseExport(csv(["x,,3,4"])), /not a number/);
});

test("brand spellings", () => {
  for (const q of ["flowstate ai", "Flow State", "flo state", "flow-state nz", "ivan barnett"]) assert.ok(isBrand(q), q);
  for (const q of ["ai for tradies", "flow chart software"]) assert.ok(!isBrand(q), q);
});

test("compare finds wins, losses, new and vanished", () => {
  const rows = (list) => parseExport(csv(list)).rows;
  const r = compare(
    rows(["lost click,2,10,3", "big drop,0,9,30", "noise,0,5,30", "gone,0,4,8"]),
    rows(["lost click,1,10,3", "big drop,0,6,30", "noise,0,3,30", "edge,0,1,5", "far,0,9,20.1", "near,0,7,20"]),
  );
  assert.deepEqual(r.losing.map((x) => x.key), ["lost click", "big drop"]);
  assert.deepEqual(r.wins.map((x) => x.key), ["near", "edge"]);
  assert.deepEqual(r.added.map((x) => x.key), ["far", "near", "edge"]);
  assert.deepEqual(r.vanished.map((x) => x.key), ["gone"]);
});

test("warns about unknown, unequal and overlapping periods", () => {
  const p = parsePeriod;
  assert.match(periodWarnings()[0], /unknown/);
  assert.deepEqual(periodWarnings(p("2026-10-01..2026-10-28"), p("2026-10-29..2026-11-25")), []);
  assert.match(periodWarnings(p("2026-11-08..2026-12-05"), p("2026-11-15..2026-12-12"))[0], /share 21 days/);
  assert.match(periodWarnings(p("2026-10-01..2026-10-07"), p("2026-10-29..2026-11-25"))[0], /differ in length/);
  assert.throws(() => p("2026-12-05..2026-11-08"), /must look like/);
});

test("file report shows raw counts, no percentages, and flags trimmed files", () => {
  const out = fileReport(parseExport(csv(["flowstate,1,20,8"])), parseExport(csv(["a|b,0,3,9", "clicked,1,1,3"])));
  assert.match(out, /Warning: Period length unknown/);
  assert.match(out, /no row without clicks under 3 impressions/);
  assert.match(out, /a\\\|b/);
  assert.doesNotMatch(out, /%/);
  assert.throws(() => fileReport(parseExport(csv(["a,0,1,1"])), { dimension: "page", rows: [] }), /two page exports/);
});

test("missing credentials and bad arguments give one clear sentence", async () => {
  await assert.rejects(main(["--api"], {}), /^Error: API mode needs a Google service account key: set GSC_KEY_FILE/);
  await assert.rejects(main(["one.csv"], {}), /Usage:/);
});

test("refuses a key inside a git checkout and never echoes key text", () => {
  const dir = mkdtempSync(join(tmpdir(), "gsc-"));
  try {
    const file = join(dir, "key.json");
    writeFileSync(file, JSON.stringify(key));
    assert.equal(loadKey(file).client_email, key.client_email);
    writeFileSync(file, "SECRETTEXT");
    assert.throws(() => loadKey(file), (e) => !e.message.includes("SECRET"));
    mkdirSync(join(dir, ".git"));
    assert.throws(() => loadKey(file), /inside a git checkout/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("JWT is signed RS256 with the read-only scope", () => {
  const [head, claims, sig] = signJwt(key, 1000).split(".");
  assert.ok(createVerify("RSA-SHA256").update(`${head}.${claims}`).verify(publicKey, sig, "base64url"));
  const c = JSON.parse(Buffer.from(claims, "base64url"));
  assert.equal(c.scope, "https://www.googleapis.com/auth/webmasters.readonly");
  assert.equal(c.exp - c.iat, 3600);
});

test("API periods are two adjacent 28-day windows", () => {
  const { earlier, later } = apiPeriods(new Date("2026-12-24T00:00:00Z"));
  assert.deepEqual([earlier.days, later.days, later.end], [28, 28, "2026-12-21"]);
  assert.deepEqual(periodWarnings(earlier, later), []);
});

test("API report queries both periods and lists unindexed sitemap URLs", async () => {
  const calls = [];
  const reply = (body, ok = true) => ({ ok, status: ok ? 200 : 403, json: async () => body, text: async () => body });
  const fetchFn = async (url, options = {}) => {
    calls.push(url);
    if (url.endsWith("/token")) return reply({ access_token: "t" });
    if (url.endsWith("sitemap.xml")) return reply("<loc>https://x.test/a/</loc><loc>https://x.test/b/</loc><loc>https://x.test/c/</loc>");
    const body = JSON.parse(options.body);
    assert.equal(options.headers.authorization, "Bearer t");
    if (body.dimensions) return reply({ rows: [{ keys: [`${body.dimensions[0]} one`], clicks: 1, impressions: 4, position: 6 }] });
    if (body.inspectionUrl.endsWith("/c/")) return reply({ error: { message: "quota" } }, false);
    const pass = body.inspectionUrl.endsWith("/a/");
    return reply({ inspectionResult: { indexStatusResult: { verdict: pass ? "PASS" : "NEUTRAL", coverageState: "Crawled - currently not indexed" } } });
  };
  const out = await apiReport({ key, site: "sc-domain:x.test", fetchFn, now: new Date("2026-12-24T00:00:00Z") });
  assert.ok(calls.includes("https://www.googleapis.com/webmasters/v3/sites/sc-domain%3Ax.test/searchAnalytics/query"));
  assert.ok(calls.includes("https://x.test/sitemap.xml"));
  assert.match(out, /query one/);
  assert.match(out, /page one/);
  assert.match(out, /not indexed \(1 of 3\)/);
  assert.match(out, /\| https:\/\/x\.test\/b\/ \| Crawled - currently not indexed \| never \|/);
  assert.match(out, /Could not check \(1\)[\s\S]*\/c\/: Google returned HTTP 403.*quota/);
});
