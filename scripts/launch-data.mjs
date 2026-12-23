// Trims a Launch Library 2 launch down to the fields the app displays.
export const toLaunch = (launch) => {
  // LL2 names are "<rocket> | <mission>"; the app shows the rocket separately.
  const [rocket, ...mission] = launch.name.split(" | ");
  const link = launch.info_urls?.[0] ?? launch.vid_urls?.[0];

  return {
    id: launch.id,
    flight_number: launch.agency_launch_attempt_count,
    name: mission.join(" | ") || rocket,
    date_utc: launch.net,
    date_precision: launch.net_precision?.name ?? null,
    rocket_name: launch.rocket?.configuration?.full_name ?? rocket,
    status: launch.status.name,
    details: launch.mission?.description?.replace(/\r\n/g, "\n") || null,
    links: { article: link?.url ?? null },
  };
};

// Pages are fetched separately, so a launch can move between them and repeat.
export const toLaunches = (results) => {
  const byId = new Map(results.map((item) => [item.id, toLaunch(item)]));
  return [...byId.values()].sort(
    (a, b) =>
      a.date_utc.localeCompare(b.date_utc) || a.id.localeCompare(b.id)
  );
};
