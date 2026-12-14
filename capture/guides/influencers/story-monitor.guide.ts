import { defineGuide } from "../../types.js";
import { influencersUrl, openWithDates } from "./shared.js";
import { detailsPanel, feed, firstCard, openFirstCard, scrollToFeed } from "./monitor.guide.js";

// The demo account has no stories from the last 24 hours, so the stories strip and player can't be shot.
export default defineGuide({
    doc: "audience-intelligence/web/influencers/story-monitor",
    shots: [
        {
            name: "stories-feed",
            url: influencersUrl("monitor"),
            prepare: async (ctx) => {
                await openWithDates(ctx);
                await ctx.page.getByRole("button", { name: ctx.t("influencers.monitor.content_kinds.story"), exact: true }).click();
                await scrollToFeed(ctx);
            },
            highlight: feed,
        },
        { name: "stories-card", target: firstCard },
        {
            name: "stories-details",
            prepare: (ctx) => openFirstCard(ctx, "influencers.monitor.story_details"),
            highlight: (ctx) => detailsPanel(ctx, "influencers.monitor.story_details"),
        },
    ],
});
