// Check the external links on the live site (monthly; see docs/sweeps/2026-12-24-external-links.md).
//
// Usage (repo root): node --max-http-header-size=65536 scripts/check-links.mjs [base-url]
// (without the flag, sites with very large response headers, such as worksafe.govt.nz, show as unclear)
// Reads <base-url>/sitemap.xml, collects the external <a> links on every page and requests each once.
// Prints Markdown. Exit code 1 if a link is dead (404, 410 or no such host), 2 if the site couldn't
// be read, otherwise 0. A refused or unanswered request is "unclear", never "dead".

import { pathToFileURL } from "node:url";
import { attrs, decode } from "./audit-site.mjs";

const SITE = "https://flowstate.net.nz";
const HEADERS = { "user-agent": "Mozilla/5.0 (compatible; link-check/1.0)", accept: "text/html,application/xhtml+xml,*/*;q=0.8" };
const TIMEOUT_MS = 10_000, GAP_MS = 1000, CONCURRENCY = 8;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const bare = (host) => host.replace(/^www\./, "");

/** External http(s) links in the <a> tags of one page, without fragments. */
export function externalLinks(html, pageUrl, ownHosts) {
  const body = html.replace(/<!--[\s\S]*?-->/g, "").replace(/<script\b[\s\S]*?<\/script>/gi, "");
  const found = new Set();
  for (const [tag] of body.matchAll(/<a\b[^>]*>/gi)) {
    let u;
    try { u = new URL(attrs(tag).href, pageUrl); } catch { continue; }
    if (!/^https?:$/.test(u.protocol) || ownHosts.has(bare(u.hostname))) continue;
    u.hash = "";
    found.add(u.href);
  }
  return [...found];
}

async function pool(items, limit, fn) {
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) await fn(items[next++]);
  }));
}

async function readText(url, fetchFn) {
  let problem;
  for (let tries = 0; tries < 2; tries++) {
    try {
      const res = await fetchFn(url, { headers: HEADERS, signal: AbortSignal.timeout(TIMEOUT_MS) });
      if (res.ok) return await res.text();
      problem = `HTTP ${res.status}`;
    } catch (e) { problem = e.cause?.code ?? e.message; }
  }
  throw new Error(`Couldn't read ${url}: ${problem}`);
}

/** Map of external URL to the site paths that link to it, from every page in the sitemap. */
export async function collect(base, fetchFn = fetch) {
  const root = new URL(base);
  const xml = await readText(new URL("/sitemap.xml", root).href, fetchFn);
  // The sitemap names production URLs; read the same paths from the base given.
  const paths = [...xml.matchAll(/<loc>\s*(.*?)\s*<\/loc>/g)].map((m) => new URL(decode(m[1])).pathname);
  if (!paths.length) throw new Error(`No URLs in the sitemap at ${root.origin}/sitemap.xml`);
  const own = new Set([bare(root.hostname), bare(new URL(SITE).hostname)]);
  const links = new Map();
  await pool(paths, CONCURRENCY, async (path) => {
    const url = new URL(path, root).href;
    for (const link of externalLinks(await readText(url, fetchFn), url, own))
      links.set(link, [...(links.get(link) ?? []), path].sort());
  });
  return { links, pages: paths.length };
}

// http to https, www and a trailing slash don't make it a different page.
const samePage = (a, b) => {
  const key = (s) => { const u = new URL(s); return bare(u.hostname) + u.pathname.replace(/\/$/, "") + u.search; };
  return key(a) === key(b);
};

async function once(url, fetchFn) {
  let current = url, moved = url, permanent = true;
  try {
    const signal = AbortSignal.timeout(TIMEOUT_MS);
    for (let hops = 0; hops <= 8; hops++) {
      const res = await fetchFn(current, { method: "GET", redirect: "manual", headers: HEADERS, signal });
      res.body?.cancel().catch(() => {}); // the status and headers are all we need
      const { status } = res, location = res.headers.get("location");
      if (status >= 300 && status < 400 && location) {
        current = new URL(location, current).href;
        // Only an unbroken run of permanent redirects from the start counts as a move.
        permanent &&= status === 301 || status === 308;
        if (permanent) moved = current;
        continue;
      }
      if (status === 404 || status === 410) return { kind: "dead", detail: `HTTP ${status}${current === url ? "" : ` at ${current}`}` };
      if (!samePage(url, moved)) {
        const home = new URL(moved).pathname === "/" && new URL(url).pathname !== "/";
        const answer = status >= 200 && status < 300 ? "" : `, which answered HTTP ${status}`;
        return { kind: "moved", detail: `to ${moved}${home ? " (a home page)" : ""}${answer}` };
      }
      if (status >= 200 && status < 300) return { kind: "ok", detail: `HTTP ${status}` };
      return { kind: "unclear", detail: `HTTP ${status}`, retry: status === 429 || (status >= 500 && status < 600) };
    }
    return { kind: "unclear", detail: "too many redirects" };
  } catch (e) {
    const code = e.cause?.code ?? e.code;
    if (code === "ENOTFOUND") return { kind: "dead", detail: "no such host (DNS)", retry: true };
    return { kind: "unclear", detail: e.name === "TimeoutError" ? "timed out" : (code ?? e.message), retry: true };
  }
}

export async function checkLink(url, { fetchFn = fetch, sleep = wait } = {}) {
  let result = await once(url, fetchFn);
  if (result.retry) {
    await sleep(GAP_MS * 2);
    result = await once(url, fetchFn);
  }
  return { url, kind: result.kind, detail: result.detail };
}

/** Hosts run side by side; links on one host run one at a time, with a gap. */
export async function checkAll(urls, { fetchFn = fetch, sleep = wait } = {}) {
  const hosts = Map.groupBy(urls, (u) => bare(new URL(u).hostname));
  const results = [];
  // Biggest hosts first, so they don't hold up the end of the run.
  await pool([...hosts.values()].sort((a, b) => b.length - a.length), CONCURRENCY, async (list) => {
    for (const [i, url] of list.entries()) {
      if (i) await sleep(GAP_MS);
      results.push(await checkLink(url, { fetchFn, sleep }));
    }
  });
  return results.sort((a, b) => a.url.localeCompare(b.url));
}

export function report({ base, pages, links, results }) {
  const of = (kind) => results.filter((r) => r.kind === kind);
  const table = (title, kind) => {
    const rows = of(kind).map((r) => `| ${r.url} | ${r.detail} | ${links.get(r.url).join(" ")} |`.replace(/(?<=\S)\|(?=\S)/g, "%7C"));
    return `## ${title} (${rows.length})\n\n${rows.length ? `| link | result | on pages |\n|---|---|---|\n${rows.join("\n")}` : "None."}`;
  };
  return [
    `Checked ${results.length} external links on ${pages} pages of ${base}: ${of("ok").length} ok, ${of("dead").length} dead, ${of("moved").length} moved, ${of("unclear").length} blocked or unclear.`,
    table("Dead", "dead"),
    table("Moved permanently", "moved"),
    table("Blocked or unclear: open in a browser", "unclear"),
  ].join("\n\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const base = process.argv[2] || SITE;
  try {
    const { links, pages } = await collect(base);
    const results = await checkAll([...links.keys()]);
    console.log(report({ base, pages, links, results }));
    process.exitCode = results.some((r) => r.kind === "dead") ? 1 : 0;
  } catch (e) {
    console.error(e.message);
    process.exitCode = 2;
  }
}
