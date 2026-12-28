import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { classify, cleanPath, parseLine, report, sitemapPaths, summarise } from "./crawler-report.mjs";

// All made up. IP addresses are from the documentation ranges.
const GPT = "Mozilla/5.0 AppleWebKit/537.36 (compatible; GPTBot/1.0; +https://openai.com/gptbot)";
const HUMAN = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Safari/604.1";
const drain = (ua, url, status = 200, timestamp = "2026-12-20T01:00:00Z") =>
  JSON.stringify({ log_type: "traffic", client_ip: "203.0.113.9", user_agent: ua, url, status_code: status, timestamp });
const combined = (ua, path, status = 200) =>
  `198.51.100.7 - - [21/Dec/2026:09:00:00 +1300] "GET ${path} HTTP/1.1" ${status} 512 "-" "${ua}"`;
const SITEMAP = ["/", "/about/", "/services/"].map((p) => `<url><loc>https://flowstate.net.nz${p}</loc></url>`).join("");

test("classifies each kind of crawler and leaves people alone", () => {
  const group = (ua) => classify(ua)?.group;
  assert.equal(group(GPT), "training");
  assert.equal(group("Mozilla/5.0 (compatible; OAI-SearchBot/1.0)"), "search");
  assert.equal(group("Mozilla/5.0 (compatible; Claude-SearchBot/1.0)"), "search");
  assert.equal(group("Mozilla/5.0 (compatible; Perplexity-User/1.0)"), "user");
  assert.equal(classify("Googlebot-Image/1.0").name, "Googlebot");
  assert.equal(classify("GoogleOther-Image/1.0").name, "GoogleOther");
  assert.equal(classify(HUMAN), null);
  assert.equal(classify(undefined), null);
});

test("reads drain lines, wrapped function log lines and combined lines", () => {
  assert.equal(parseLine(drain(GPT, "https://flowstate.net.nz/about/")).status, 200);
  const wrapped = JSON.stringify({ timestamp: "2026-12-20T01:00:00Z", message: `INFO ${JSON.stringify({ user_agent: GPT, url: "/about/", status: 404 })}` });
  assert.deepEqual(parseLine(wrapped), { ua: GPT, url: "/about/", status: 404, time: Date.parse("2026-12-20T01:00:00Z") });
  assert.equal(parseLine(combined(GPT, "/about/")).time, Date.parse("2026-12-20T20:00:00Z"));
  assert.equal(parseLine("{broken"), null);
  assert.equal(parseLine("deploy finished"), null);
});

test("cleans paths", () => {
  assert.equal(cleanPath("https://flowstate.net.nz/about?email=a@b.nz"), "/about/");
  assert.equal(cleanPath("/blog/index.html"), "/blog/");
  assert.equal(cleanPath("/llms.txt"), "/llms.txt");
  assert.equal(cleanPath("/private/p/someone/"), "/private/(hidden)");
  assert.equal(cleanPath("/find/203.0.113.9"), "/find/(hidden)/");
  assert.equal(cleanPath("//evil.example/x"), "/evil.example/x/");
});

test("reports pages, statuses and missed sitemap pages without IPs or people", () => {
  const text = report(summarise([
    drain(GPT, "https://flowstate.net.nz/", 200, "2026-12-19T01:00:00Z"),
    drain(GPT, "https://flowstate.net.nz/", 304),
    combined("ChatGPT-User/1.0", "/services/", 404),
    drain(HUMAN, "https://flowstate.net.nz/about/"),
    drain(HUMAN, "https://flowstate.net.nz/people-only/"),
    "not a log line",
  ]), sitemapPaths(SITEMAP));
  assert.match(text, /3 crawler requests out of 5 requests read \(1 lines not understood\)/);
  assert.match(text, /\| GPTBot \| \/ \| 2 \| 2026-12-20 \| 200 x1, 304 x1 \|/);
  assert.match(text, /\| ChatGPT-User \| \/services\/ \| 1 \| 2026-12-20 \| 404 x1 \|/);
  assert.match(text, /## Search index\n\nNone seen\./);
  assert.match(text, /2 of 3 had no successful crawler request[\s\S]*- \/about\/\n- \/services\//);
  assert.doesNotMatch(text, /203\.0\.113|198\.51\.100|iPhone|people-only/);
});

test("command line prints a report and explains unusable input", () => {
  const dir = mkdtempSync(join(tmpdir(), "crawlers-"));
  try {
    writeFileSync(join(dir, "log.jsonl"), `${drain(GPT, "/about/")}\r\n`);
    writeFileSync(join(dir, "sitemap.xml"), SITEMAP);
    writeFileSync(join(dir, "empty.log"), JSON.stringify({ url: "/about/" }));
    const run = (...args) => spawnSync(process.execPath, [fileURLToPath(new URL("./crawler-report.mjs", import.meta.url)), ...args], { cwd: dir, encoding: "utf8" });
    assert.match(run("log.jsonl", "sitemap.xml").stdout, /2 of 3 had no successful crawler request/);
    assert.match(run("log.jsonl").stdout, /no sitemap given/);
    assert.match(run("empty.log").stderr, /exclude PII/);
    assert.equal(run("missing.log").status, 2);
    assert.match(run().stderr, /Usage/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
