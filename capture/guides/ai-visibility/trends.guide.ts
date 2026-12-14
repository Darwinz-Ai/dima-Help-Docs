import { defineGuide } from "../../types.js";
import { GEO_URL, openTab } from "./shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/ai-visibility/trends",
    account: "geo",
    shots: [
        {
            name: "trends-page",
            url: GEO_URL,
            prepare: async (ctx) => {
                await openTab(ctx, "geo_trends");
                await ctx.card(ctx.t("geo.trends.mention_rate.title")).waitFor();
                // Let the charts finish drawing their lines
                await ctx.page.waitForTimeout(2500);
            },
        },
        {
            name: "trends-month-hint",
            prepare: async ({ page, t }) => {
                await page.getByRole("combobox", { name: t("geo.filters.month") }).hover();
                await page.getByText(t("geo.filters.month_trends_hint")).first().waitFor();
            },
            highlight: ({ page, t }) => page.getByRole("combobox", { name: t("geo.filters.month") }),
        },
        {
            name: "trends-mention-rate",
            prepare: async ({ page }) => {
                await page.mouse.move(0, 0);
            },
            target: ({ card, t }) => card(t("geo.trends.mention_rate.title")),
        },
        { name: "trends-share-of-voice", target: ({ card, t }) => card(t("geo.trends.visibility_share.title")) },
        { name: "trends-topics", target: ({ card, t }) => card(t("geo.trends.topics.title")) },
        { name: "trends-sentiment-sources", target: ({ card, t }) => card(t("geo.trends.client.title")) },
    ],
});
