import { defineGuide } from "../../types.js";
import { influencersUrl, openWithDates } from "./shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/influencers/impact-analysis",
    shots: [
        { name: "analytics-page", url: influencersUrl("analytics"), prepare: openWithDates },
        {
            name: "analytics-scorecards",
            // The smallest box holding the first and the last scorecard
            target: ({ page, t }) =>
                page
                    .getByText(t("influencers.impact_analytics.scorecards.total_views"), { exact: true })
                    .first()
                    .locator(`xpath=ancestor::*[.//*[normalize-space(text())="${t("influencers.impact_analytics.scorecards.total_content")}"]][1]`),
        },
        { name: "analytics-performance-table", highlight: ({ card, t }) => card(t("influencers.impact_analytics.table.title")) },
        { name: "analytics-by-platform", highlight: ({ card, t }) => card(t("influencers.impact_analytics.distribution.by_platform")) },
        { name: "analytics-by-size", highlight: ({ card, t }) => card(t("influencers.impact_analytics.distribution.by_size")) },
    ],
});
