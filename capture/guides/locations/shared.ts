// A fixed, past period so the numbers in the screenshots don't move between runs.
// Pick one where the demo account has plenty of reviews; move it forward when the guides should show newer data.
const FROM = "2026-11-01T00:00:00+03:00";
const TO = "2026-11-30T23:59:59+03:00";

export const locationsUrl = (tab: "overview" | "monitor" | "analytics") =>
    `/locations?tab=${tab}&dateFrom=${encodeURIComponent(FROM)}&dateTo=${encodeURIComponent(TO)}`;
