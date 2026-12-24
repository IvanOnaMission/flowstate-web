// Which AI and search crawlers fetched which pages (docs/research/ai-crawler-tracking-2026-12.md).
// Local only: no network, no dependencies. Never prints IP addresses or human visitors' requests.
//
// Usage (repo root): node scripts/crawler-report.mjs <log file> [sitemap.xml]
// The log file holds JSON lines (Netlify log drain fields) or combined log format lines.
// The sitemap defaults to out/sitemap.xml, when a build is there.

import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const GROUPS = {
  training: "Training",
  search: "Search index",
  user: "User-triggered",
  other: "Other (ads, testing, research)",
};

// Tokens from each vendor's crawler page, checked 2026-12-24. Google-Extended and
// Applebot-Extended are robots.txt switches and never appear in a log.
const CRAWLERS = [
  ["GPTBot", "training"], ["ClaudeBot", "training"],
  ["OAI-SearchBot", "search"], ["Claude-SearchBot", "search"], ["PerplexityBot", "search"],
  ["Googlebot", "search"], ["bingbot", "search"], ["Applebot", "search"],
  ["ChatGPT-User", "user"], ["Claude-User", "user"], ["Claude-Agent", "user"], ["Perplexity-User", "user"],
  ["Google-Agent", "user"], ["Google-GeminiNotebook", "user"], ["Google-NotebookLM", "user"],
  ["OAI-AdsBot", "other"], ["Google-InspectionTool", "other"], ["Google-CloudVertexBot", "other"], ["GoogleOther", "other"],
].map(([name, group]) => ({ name, group, re: new RegExp(`(?<![a-z])${name}(?![a-z])`, "i") }));

// Googlebot-Image and friends count as Googlebot, GoogleOther-Image as GoogleOther.
export const classify = (ua) => CRAWLERS.find((c) => c.re.test(ua ?? "")) ?? null;

// Query strings are dropped, and anything that could identify a person or an unlisted link is masked.
export function cleanPath(url) {
  let path;
  try {
    path = new URL(/^https?:/i.test(url) ? url : `http://x/${String(url).replace(/^\/+/, "")}`).pathname;
  } catch {
    return null;
  }
  if (/^\/private\//i.test(path)) return "/private/(hidden)";
  path = path
    .replace(/[^/]*(?:@|%40)[^/]*/gi, "(hidden)")
    .replace(/(?:\d{1,3}\.){3}\d{1,3}|(?:[0-9a-f]{0,4}:){3,}[0-9a-f]{0,4}/gi, "(hidden)")
    .replace(/[|`<>]/g, encodeURIComponent)
    .replace(/\/index\.html$/, "/");
  return /\/$|\.[a-z0-9]+$/i.test(path) ? path : `${path}/`;
}

const COMBINED = /^\S+ \S+ \S+ \[([^\]]+)\] "[A-Z]+ (\S+)[^"]*" (\d{3}) \S+ "(?:[^"\\]|\\.)*" "((?:[^"\\]|\\.)*)"/;
const MONTHS = "JanFebMarAprMayJunJulAugSepOctNovDec";

const parseJson = (s) => {
  try {
    const value = JSON.parse(s);
    return value && typeof value === "object" ? value : null;
  } catch {
    return null;
  }
};

// Returns { ua, url, status, time } or null when the line isn't a request.
export function parseLine(line) {
  const text = line.trim();
  if (text.startsWith("{")) {
    let r = parseJson(text);
    if (!r) return null;
    // A function log wraps what was logged in "message" (or "content").
    const inner = [r.message, r.content].map((m) => typeof m === "string" && parseJson(m.slice(m.indexOf("{")))).find(Boolean);
    if (inner) r = { ...r, ...inner };
    const ua = r.user_agent ?? r.userAgent ?? r["user-agent"];
    const url = r.url ?? r.request_path ?? r.path;
    if (typeof ua !== "string" || typeof url !== "string") return null;
    return { ua, url, status: Number(r.status_code ?? r.status) || null, time: Date.parse(r.timestamp ?? r.time) || null };
  }
  const m = text.match(COMBINED);
  if (!m) return null;
  const [, stamp, url, status, ua] = m;
  const t = stamp.match(/^(\d\d)\/(\w{3})\/(\d{4}):(\d\d:\d\d:\d\d) ([+-]\d\d)(\d\d)$/);
  const time = t ? Date.parse(`${t[3]}-${String(MONTHS.indexOf(t[2]) / 3 + 1).padStart(2, "0")}-${t[1]}T${t[4]}${t[5]}:${t[6]}`) : NaN;
  return { ua, url, status: Number(status), time: time || null };
}

export function summarise(lines) {
  const rows = new Map();
  const totals = { requests: 0, unread: 0, crawler: 0, first: null, last: null };
  for (const line of lines) {
    if (!line.trim()) continue;
    const request = parseLine(line);
    if (!request) {
      totals.unread++;
      continue;
    }
    totals.requests++;
    const { time, status } = request;
    if (time) {
      totals.first = Math.min(time, totals.first ?? time);
      totals.last = Math.max(time, totals.last ?? time);
    }
    const bot = classify(request.ua);
    const path = bot && cleanPath(request.url);
    if (!path) continue;
    totals.crawler++;
    const key = `${bot.name} ${path}`;
    const row = rows.get(key) ?? { crawler: bot.name, group: bot.group, path, count: 0, last: null, statuses: {}, ok: false };
    row.count++;
    if (time) row.last = Math.max(time, row.last ?? time);
    row.statuses[status ?? "?"] = (row.statuses[status ?? "?"] ?? 0) + 1;
    row.ok ||= !status || status < 400;
    rows.set(key, row);
  }
  return { rows: [...rows.values()], totals };
}

export const sitemapPaths = (xml) => [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => cleanPath(m[1])).filter(Boolean);

const day = (time) => (time ? new Date(time).toISOString().slice(0, 10) : "?");
const table = (head, body) => [head, head.map(() => "---"), ...body].map((cells) => `| ${cells.join(" | ")} |`).join("\n");

export function report({ rows, totals }, sitemap) {
  const out = [
    "# Crawler report",
    `${totals.crawler} crawler requests out of ${totals.requests} requests read (${totals.unread} lines not understood). Dates are UTC: ${day(totals.first)} to ${day(totals.last)}.`,
    "Crawlers are named from the user agent alone, which anyone can fake. IP addresses are not checked.",
  ];
  for (const [group, title] of Object.entries(GROUPS)) {
    const mine = rows.filter((r) => r.group === group)
      .sort((a, b) => a.crawler.localeCompare(b.crawler) || b.count - a.count || a.path.localeCompare(b.path));
    out.push(`## ${title}`, mine.length
      ? table(["Crawler", "Page", "Requests", "Last seen", "Status codes"], mine.map((r) => [
        r.crawler, r.path, r.count, day(r.last), Object.entries(r.statuses).map(([s, n]) => `${s} x${n}`).join(", "),
      ]))
      : "None seen.");
  }
  out.push("## Sitemap pages no crawler fetched");
  if (!sitemap?.length) out.push("Not checked: no sitemap given.");
  else {
    const fetched = new Set(rows.filter((r) => r.ok).map((r) => r.path));
    const missed = sitemap.filter((p) => !fetched.has(p));
    out.push(missed.length
      ? `${missed.length} of ${sitemap.length} had no successful crawler request in this file. That covers only the dates above.\n\n${missed.map((p) => `- ${p}`).join("\n")}`
      : `None. All ${sitemap.length} were fetched.`);
  }
  return out.join("\n\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const fail = (message) => {
    console.error(message);
    process.exit(2);
  };
  const [log, given] = process.argv.slice(2);
  if (!log) fail("Usage: node scripts/crawler-report.mjs <log file> [sitemap.xml]");
  for (const file of [log, given]) if (file && !existsSync(file)) fail(`File not found: ${file}`);
  const summary = summarise(readFileSync(log, "utf8").split("\n"));
  if (!summary.totals.requests)
    fail("No requests read. Expected JSON lines with url and user_agent, or combined log format. A Netlify log drain set to exclude PII has no user_agent.");
  const sitemap = given ?? (existsSync("out/sitemap.xml") ? "out/sitemap.xml" : null);
  console.log(report(summary, sitemap && sitemapPaths(readFileSync(sitemap, "utf8"))));
}
