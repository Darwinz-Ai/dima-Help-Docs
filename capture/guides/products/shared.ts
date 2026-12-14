import type { ShotContext } from "../../types.js";

// A fixed, past period so the numbers in the screenshots don't move between runs.
// Pick one where the demo account has plenty of reviews; move it forward when the guides should show newer data.
const FROM = "2026-11-01T00:00:00+03:00";
const TO = "2026-11-30T23:59:59+03:00";

export const productsUrl = (tab: "overview" | "monitor" | "analytics") =>
    `/products?tab=${tab}&dateFrom=${encodeURIComponent(FROM)}&dateTo=${encodeURIComponent(TO)}`;

/** AI insight cards are written when the page opens, which can take up to 2 minutes. */
export const waitForInsights = async ({ page, t }: ShotContext) => {
    await page.getByText(t("shared.insight_card.writing")).first().waitFor({ state: "hidden", timeout: 150_000 });
};

/** Top complaints are read by AI when Analytics opens, which can take up to 2 minutes. */
export const waitForComplaints = async ({ page, t }: ShotContext) => {
    await page.getByText(t("products.analytics.complaints.writing")).waitFor({ state: "hidden", timeout: 150_000 });
};
