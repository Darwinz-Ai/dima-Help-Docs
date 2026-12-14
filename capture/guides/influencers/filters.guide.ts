import { defineGuide } from "../../types.js";
import { contentBar, discoverSide, influencersUrl, openWithDates, pinDiscoverSplit, scrollDialogToTop } from "./shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/influencers/filters",
    shots: [
        {
            name: "filters-discover",
            url: influencersUrl("discover"),
            prepare: async (ctx) => {
                await pinDiscoverSplit(ctx);
                await discoverSide(ctx, "pool").getByRole("button", { name: ctx.t("influencers.monitor.filter_btn") }).click();
                await ctx.page.getByRole("dialog").waitFor();
                await scrollDialogToTop(ctx);
            },
            target: ({ page }) => page.getByRole("dialog"),
        },
        {
            name: "filters-content-bar",
            url: influencersUrl("monitor"),
            prepare: openWithDates,
            highlight: contentBar,
        },
        {
            name: "filters-general-tab",
            prepare: async ({ page, t }) => {
                await page.getByRole("button", { name: t("influencers.monitor.filter_btn") }).click();
                await page.getByRole("dialog").waitFor();
                await scrollDialogToTop({ page });
            },
            target: ({ page }) => page.getByRole("dialog"),
        },
        {
            name: "filters-content-tab",
            prepare: async ({ page, t }) => {
                await page.getByRole("dialog").getByText(t("influencers.monitor.tabs.content"), { exact: true }).first().click();
                await scrollDialogToTop({ page });
            },
            target: ({ page }) => page.getByRole("dialog"),
        },
    ],
});
