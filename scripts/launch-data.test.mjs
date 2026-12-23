import test from "node:test";
import assert from "node:assert/strict";
import { toLaunch, toLaunches } from "./launch-data.mjs";

const launch = (overrides = {}) => ({
  id: "b",
  name: "Falcon 9 Block 5 | USSF-491",
  net: "2026-12-17T06:19:16Z",
  net_precision: { name: "Second" },
  status: { id: 3, name: "Launch Successful" },
  rocket: { configuration: { full_name: "Falcon 9 Block 5" } },
  mission: { description: "One\r\nTwo" },
  agency_launch_attempt_count: 757,
  info_urls: [{ url: "https://example.com/info" }],
  vid_urls: [{ url: "https://example.com/video" }],
  ...overrides,
});

test("maps a launch to the fields the app uses", () => {
  assert.deepEqual(toLaunch(launch()), {
    id: "b",
    flight_number: 757,
    name: "USSF-491",
    date_utc: "2026-12-17T06:19:16Z",
    date_precision: "Second",
    rocket_name: "Falcon 9 Block 5",
    status: "Launch Successful",
    details: "One\nTwo",
    links: { article: "https://example.com/info" },
  });
});

test("falls back to video, then to no link", () => {
  assert.equal(
    toLaunch(launch({ info_urls: [] })).links.article,
    "https://example.com/video"
  );
  assert.equal(
    toLaunch(launch({ info_urls: [], vid_urls: [] })).links.article,
    null
  );
});

test("copes with missing mission, precision and mission name", () => {
  const result = toLaunch(
    launch({ name: "Starship", mission: null, net_precision: null })
  );
  assert.equal(result.name, "Starship");
  assert.equal(result.details, null);
  assert.equal(result.date_precision, null);
});

test("removes duplicates and sorts by date", () => {
  const earlier = launch({ id: "a", net: "2020-01-01T00:00:00Z" });
  assert.deepEqual(
    toLaunches([launch(), earlier, launch()]).map((item) => item.id),
    ["a", "b"]
  );
});
