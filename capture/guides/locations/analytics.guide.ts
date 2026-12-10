import { defineGuide } from "../../types.js";
import { locationsUrl } from "./shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/locations/analytics",
    shots: [
        {
            name: "analytics-page",
            url: locationsUrl("analytics"),
            // Top complaints are written by AI when the page opens, which can take up to 2 minutes
            prepare: async ({ page, t }) => {
                await page.getByText(t("locations.analytics.complaints.writing")).waitFor({ state: "hidden", timeout: 150_000 });
            },
        },
        {
            name: "analytics-kpis",
            // The smallest box holding both the first and the last number card
            target: ({ page, t }) =>
                page
                    .getByText(t("locations.analytics.average_rating"), { exact: true })
                    .first()
                    .locator(`xpath=ancestor::*[.//*[normalize-space(text())="${t("locations.analytics.lowest_rated")}"]][1]`),
        },
        { name: "analytics-negative-by-branch", target: ({ card, t }) => card(t("locations.analytics.negative_title")) },
        { name: "analytics-top-complaints", target: ({ card, t }) => card(t("locations.analytics.complaints.title")) },
        { name: "analytics-branches-table", target: ({ card, t }) => card(t("locations.analytics.table_title")) },
        { name: "analytics-insights", target: ({ card, t }) => card(t("locations.analytics.insights_title")) },
    ],
});
