// Lists the pages that quote other companies' facts, and how long ago those facts were checked.
// A page says "last checked", "read" or "checked" with a date; this finds the oldest such date per page.
// Usage: npm run report:facts            (flags anything older than 30 days)
//        npm run report:facts -- 14      (flags anything older than 14 days)
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
const DATED = new RegExp(`\\b(?:checked|read|reread)(?: again)?(?: on)?:? (\\d{1,2}) (${MONTHS.join("|")}) (20\\d\\d)`, "gi");
const DAY = 86_400_000;

/** Every "checked" or "read" date a visitor can see, oldest first, as YYYY-MM-DD. */
export function checkedDates(source) {
  const visible = source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/^ {2}claims: \[[\s\S]*?^ {2}\],?/m, "");
  return [...new Set([...visible.matchAll(DATED)].map(([, day, month, year]) =>
    `${year}-${String(MONTHS.indexOf(month.toLowerCase()) + 1).padStart(2, "0")}-${day.padStart(2, "0")}`))].sort();
}

/** One row per page with a date, oldest first. `today` is YYYY-MM-DD. */
export function factAges(pages, today, limit = 30) {
  return pages
    .map(({ name, source }) => ({ name, oldest: checkedDates(source)[0] }))
    .filter((row) => row.oldest)
    .map((row) => ({ ...row, days: Math.round((Date.parse(today) - Date.parse(row.oldest)) / DAY) }))
    .map((row) => ({ ...row, due: row.days > limit }))
    .sort((a, b) => b.days - a.days || a.name.localeCompare(b.name));
}

function sources(dir) {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((file) => file.isFile() && /\.tsx?$/.test(file.name) && !/\.test\./.test(file.name))
    .map((file) => join(file.parentPath, file.name));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const limit = process.argv[2] === undefined ? 30 : Number(process.argv[2]);
  if (!Number.isInteger(limit) || limit < 0) {
    console.error("Give the number of days as a whole number, for example: npm run report:facts -- 14");
    process.exit(1);
  }
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Pacific/Auckland" }).format(new Date());
  const pages = ["src/app", "src/content/posts"].flatMap(sources)
    .map((path) => ({ name: relative(".", path).replaceAll("\\", "/"), source: readFileSync(path, "utf8") }));
  const rows = factAges(pages, today, limit);
  const due = rows.filter((row) => row.due).length;
  console.log(`${today}: ${rows.length} pages quote dated facts from other companies. ${due} older than ${limit} days.\n`);
  for (const row of rows) console.log(`${row.due ? "CHECK" : "ok   "}  ${String(row.days).padStart(3)} days  ${row.oldest}  ${row.name}`);
}
