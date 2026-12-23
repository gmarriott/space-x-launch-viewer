import CONSTANTS from "../../constants/Config";

export const GetLaunchesAPI = async () => {
  // Revalidate so "Reload Data" picks up newly published launches.
  const res = await fetch(CONSTANTS.LAUNCHES_URL, { cache: "no-cache" });
  if (!res.ok) {
    throw new Error(`Failed to load launches: HTTP ${res.status}`);
  }
  return res.json();
};
