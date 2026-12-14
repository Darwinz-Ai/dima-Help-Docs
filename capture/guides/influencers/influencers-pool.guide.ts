import { defineGuide } from "../../types.js";
import { cardMatching, discoverSide, influencersUrl, pinDiscoverSplit, waitForAi } from "./shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/influencers/influencers-pool",
    shots: [
        { name: "discover-page", url: influencersUrl("discover"), prepare: waitForAi },
        {
            name: "discover-suggested",
            highlight: (ctx) => cardMatching(ctx, ctx.t("influencers.discover.suggested.title")),
        },
        {
            name: "discover-pool",
            prepare: pinDiscoverSplit,
            highlight: (ctx) => discoverSide(ctx, "pool"),
        },
        {
            name: "discover-card",
            target: (ctx) => discoverSide(ctx, "pool").locator("[role=button]").first(),
        },
        {
            name: "discover-search-bar",
            highlight: (ctx) =>
                discoverSide(ctx, "pool")
                    .getByPlaceholder(ctx.t("influencers.header.search_influencers_placeholder"))
                    .locator("xpath=ancestor::div[contains(@class,'rounded-full')][1]"),
        },
        {
            name: "discover-details",
            prepare: async (ctx) => {
                await discoverSide(ctx, "pool").locator("[role=button]").first().click();
                await ctx.page.waitForTimeout(1500);
            },
            highlight: (ctx) => discoverSide(ctx, "pool"),
        },
        {
            name: "discover-details-more",
            // The rest of the panel: risk, content topics and the best and weakest post
            prepare: async (ctx) => {
                await discoverSide(ctx, "pool")
                    .locator("[data-radix-scroll-area-viewport]")
                    .first()
                    .evaluate((el) => el.scrollTo({ top: el.scrollHeight }));
                await ctx.page.waitForTimeout(1000);
            },
            highlight: (ctx) => discoverSide(ctx, "pool"),
        },
    ],
});
