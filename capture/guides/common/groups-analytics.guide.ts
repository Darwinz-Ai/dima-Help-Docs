import { defineGuide, type ShotContext } from "../../types.js";
import { GROUPS_URL, openWithDates } from "./shared.js";

/** The smallest box holding both titles, e.g. a row of two charts */
const row = ({ page }: ShotContext, first: string, second: string) =>
    page
        .getByText(first, { exact: true })
        .first()
        .locator(`xpath=ancestor::*[.//*[normalize-space(text())="${second}"]][1]`);

// The charts only Groups has, on the groups account
export default defineGuide({
    doc: "audience-intelligence/web/common/analytics",
    account: "groups",
    shots: [
        {
            name: "analytics-groups-charts",
            url: GROUPS_URL,
            prepare: (ctx) => openWithDates(ctx, "analytics"),
            // The whole page, with the per-group charts marked
            highlight: (ctx) =>
                row(
                    ctx,
                    ctx.t("socialmedia.group-analytics.group_sentiment_distribution"),
                    ctx.t("socialmedia.group-analytics.group_emotion_distribution"),
                ),
        },
    ],
});
