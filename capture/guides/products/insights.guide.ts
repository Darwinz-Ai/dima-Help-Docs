import { defineGuide } from "../../types.js";
import { productsUrl, waitForComplaints, waitForInsights } from "./shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/e-commerce-reviews/insights",
    shots: [
        {
            name: "insights-monitor",
            url: productsUrl("monitor"),
            prepare: async (ctx) => {
                await waitForInsights(ctx);
                // Show every point, not just the first
                const more = ctx.card(ctx.t("products.monitor.insights_title")).locator("button[aria-expanded=false]");
                if (await more.count()) await more.first().click();
            },
            target: ({ card, t }) => card(t("products.monitor.insights_title")),
        },
        {
            name: "insights-analytics",
            url: productsUrl("analytics"),
            prepare: async (ctx) => {
                await waitForInsights(ctx);
                await waitForComplaints(ctx);
            },
            target: ({ card, t }) => card(t("products.analytics.insights_title")),
        },
        { name: "insights-top-complaints", target: ({ card, t }) => card(t("products.analytics.complaints.title")) },
    ],
});
