import { defineGuide } from "../../types.js";
import { discoverSide, influencersUrl, pinDiscoverSplit, waitForAi, scrollDialogToTop } from "./shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/influencers/matched-influencers",
    shots: [
        {
            name: "matched-list",
            url: influencersUrl("discover"),
            prepare: async (ctx) => {
                await waitForAi(ctx);
                await pinDiscoverSplit(ctx);
            },
            highlight: (ctx) => discoverSide(ctx, "matched"),
        },
        {
            name: "matched-details",
            prepare: async (ctx) => {
                await discoverSide(ctx, "matched").locator("[role=button]").first().click();
                await ctx.page.waitForTimeout(1500);
            },
            highlight: (ctx) => discoverSide(ctx, "matched"),
        },
        {
            name: "matched-add-by-link",
            prepare: async (ctx) => {
                await ctx.page.keyboard.press("Escape");
                await discoverSide(ctx, "matched")
                    .getByRole("button", { name: ctx.t("influencers.connect_influencer.trigger_label") })
                    .click();
                await ctx.page.getByRole("dialog").waitFor();
                await scrollDialogToTop(ctx);
            },
            target: ({ page }) => page.getByRole("dialog"),
        },
        {
            name: "matched-brand-champions",
            url: influencersUrl("overview"),
            prepare: waitForAi,
            highlight: ({ card, t }) => card(t("influencers.overview.brand_champions.title")),
        },
    ],
});
