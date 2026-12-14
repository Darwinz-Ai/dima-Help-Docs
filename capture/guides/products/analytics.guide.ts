import { defineGuide } from "../../types.js";
import { productsUrl, waitForComplaints, waitForInsights } from "./shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/e-commerce-reviews/analytics",
    shots: [
        {
            name: "analytics-page",
            url: productsUrl("analytics"),
            prepare: async (ctx) => {
                await waitForInsights(ctx);
                await waitForComplaints(ctx);
            },
        },
        {
            name: "analytics-kpis",
            // The smallest box holding both the first and the last number card
            target: ({ page, t }) =>
                page
                    .getByText(t("products.analytics.average_rating"), { exact: true })
                    .first()
                    .locator(`xpath=ancestor::*[.//*[normalize-space(text())="${t("products.analytics.lowest_rated")}"]][1]`),
        },
        { name: "analytics-reviews-over-time", highlight: ({ card, t }) => card(t("products.analytics.over_time_title")) },
        { name: "analytics-top-complaints", highlight: ({ card, t }) => card(t("products.analytics.complaints.title")) },
        { name: "analytics-marketplaces", highlight: ({ card, t }) => card(t("products.analytics.platforms_title")) },
        { name: "analytics-most-reviewed", target: ({ card, t }) => card(t("products.analytics.table_title")) },
    ],
});
