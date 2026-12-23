// Downloads every SpaceX launch from Launch Library 2 into one JSON file.
// Usage: node scripts/fetch-launches.mjs [output file]
//
// The free API allows 15 requests an hour per IP address and a full download
// takes about 9, so a file less than an hour old is reused.
import { mkdir, rename, stat, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { setTimeout } from "node:timers/promises";
import { toLaunches } from "./launch-data.mjs";

const API = "https://ll.thespacedevs.com/2.3.0/launches/";
const SPACEX_ID = "121";
const PAGE_SIZE = 100;
const CONCURRENCY = 3;
const HOUR = 60 * 60 * 1000;
const REQUEST_TIMEOUT = 45_000;
const RETRY_DELAY = 5_000;

const output = process.argv[2] ?? "public/launches.json";

// Retries are shared by the whole run: 9 pages + 5 retries stays under 15.
let retriesLeft = 5;

const requestPage = async (offset) => {
  const query = new URLSearchParams({
    lsp__id: SPACEX_ID,
    mode: "detailed",
    ordering: "net",
    limit: String(PAGE_SIZE),
    offset: String(offset),
  });
  const response = await fetch(`${API}?${query}`, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT),
  });
  if (!response.ok) {
    const error = new Error(
      response.status === 429
        ? "Launch Library 2 hourly request limit reached; try later."
        : `Launch Library 2 returned HTTP ${response.status}`
    );
    // Asking again won't help with a 4xx, including the hourly limit.
    error.permanent = response.status < 500;
    throw error;
  }
  return response.json();
};

const fetchPage = async (offset) => {
  for (;;) {
    try {
      return await requestPage(offset);
    } catch (error) {
      if (error.permanent || retriesLeft === 0) throw error;
      retriesLeft -= 1;
      console.warn(
        `Launches from ${offset}: ${error.message}. Retrying (${retriesLeft} retries left).`
      );
      await setTimeout(RETRY_DELAY);
    }
  }
};

const existing = await stat(output).catch(() => null);
if (existing && Date.now() - existing.mtimeMs < HOUR) {
  console.log(`${output} is less than an hour old; delete it to refetch.`);
  process.exit(0);
}

const first = await fetchPage(0);
const results = [...first.results];
const offsets = [];
for (let offset = PAGE_SIZE; offset < first.count; offset += PAGE_SIZE) {
  offsets.push(offset);
}
while (offsets.length > 0) {
  const pages = await Promise.all(
    offsets.splice(0, CONCURRENCY).map(fetchPage)
  );
  results.push(...pages.flatMap((page) => page.results));
}

if (results.length === 0 || results.length < first.count) {
  throw new Error(`Expected ${first.count} launches, got ${results.length}`);
}

const launches = toLaunches(results);
await mkdir(dirname(output), { recursive: true });
await writeFile(`${output}.tmp`, JSON.stringify(launches));
await rename(`${output}.tmp`, output);
console.log(`Wrote ${launches.length} launches to ${output}`);
