import { defineGuide } from "../../types.js";
import type { ShotContext } from "../../types.js";
import { influencersUrl, openWithDates } from "./shared.js";
import { openFirstCard } from "./monitor.guide.js";

const replies = ({ card, t }: ShotContext) => card(t("influencers.monitor.replies.title"));

export default defineGuide({
    doc: "audience-intelligence/web/influencers/comment-analytics",
    shots: [
        { name: "replies-card", url: influencersUrl("monitor"), prepare: openWithDates, highlight: replies },
        { name: "replies-panel", target: replies },
        {
            name: "replies-post-breakdown",
            prepare: async (ctx) => {
                await openFirstCard(ctx, "influencers.monitor.post_details");
                await ctx.page.getByText(ctx.t("influencers.replies_analytics.breakdown_title"), { exact: true }).locator("visible=true").first().waitFor({ timeout: 30_000 });
                await ctx.page.waitForTimeout(1500);
            },
            highlight: ({ page, t }) =>
                page
                    .getByText(t("influencers.replies_analytics.breakdown_title"), { exact: true })
                    .locator("visible=true")
                    .first()
                    .locator("xpath=ancestor::div[contains(@class,'has-[')][1]"),
        },
    ],
});
