import { defineGuide } from "../../types.js";
import { GEO_URL, openTab } from "./shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/ai-visibility/ai-perception",
    account: "geo",
    shots: [
        {
            name: "ai-perception-page",
            url: GEO_URL,
            prepare: async (ctx) => {
                await openTab(ctx, "geo_what_ai_says");
                await ctx.card(ctx.t("geo.what_ai_says.sources.title")).waitFor();
            },
        },
        { name: "ai-perception-sentiment", target: ({ card, t }) => card(t("geo.what_ai_says.sentiment.title")) },
        { name: "ai-perception-roles", target: ({ card, t }) => card(t("geo.what_ai_says.roles.title")) },
        { name: "ai-perception-quotes", highlight: ({ card, t }) => card(t("geo.what_ai_says.quotes.title")) },
        {
            name: "ai-perception-quotes-role",
            prepare: async ({ page, t }) => {
                await page.getByRole("button", { name: t("geo.what_ai_says.quotes.role"), exact: true }).click();
                await page.getByRole("menu").waitFor();
            },
            highlight: ({ page }) => page.getByRole("menu"),
        },
        {
            name: "ai-perception-attributes",
            prepare: async ({ page }) => {
                await page.keyboard.press("Escape");
            },
            target: ({ card, t }) => card(t("geo.what_ai_says.attributes.title")),
        },
        { name: "ai-perception-sources", target: ({ card, t }) => card(t("geo.what_ai_says.sources.title")) },
        { name: "ai-perception-untracked-brands", target: ({ card, t }) => card(t("geo.what_ai_says.new_names.title")) },
        {
            // From a topic in the Overview: the tab opens narrowed to that topic
            name: "ai-perception-topic-drill-down",
            prepare: async (ctx) => {
                const { page, t, card } = ctx;
                await openTab(ctx, "geo_overview");
                await card(t("geo.overview.topics.title")).locator("button[title]").first().click();
                await page.getByRole("button", { name: t("geo.what_ai_says.topic_drill_down.clear") }).waitFor();
                await page.evaluate(() => window.scrollTo(0, 0));
                // Move the mouse off the cards so no row shows its hover state
                await page.mouse.move(300, 850);
            },
            highlight: ({ page, t }) =>
                page
                    .getByRole("button", { name: t("geo.what_ai_says.topic_drill_down.clear") })
                    .locator("xpath=ancestor::div[contains(@class,'rounded-dima')][1]"),
        },
    ],
});
