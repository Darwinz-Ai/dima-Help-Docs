import { defineGuide, type ShotContext } from "../../types.js";
import { AI_URL, OWN_PAGES_URL, openWithDates } from "./shared.js";

/** The smallest box holding both titles: a row of two charts. */
const row = (first: string, second: string) => ({ page }: ShotContext) =>
    page
        .getByText(first, { exact: true })
        .first()
        .locator(`xpath=ancestor::*[.//*[normalize-space(text())="${second}"]][1]`);

export default defineGuide({
    doc: "audience-intelligence/web/common/analytics",
    shots: [
        { name: "analytics-page", url: AI_URL, prepare: (ctx) => openWithDates(ctx, "analytics") },
        {
            name: "analytics-scorecards",
            target: (ctx) =>
                row(ctx.t("audience_intelligence_shared.analytics_scorecards.total_posts"), ctx.t("audience_intelligence_shared.analytics_scorecards.unique_users"))(ctx),
        },
        { name: "analytics-top-engagement", target: ({ card, t }) => card(t("audience_intelligence_shared.charts.top_engagement_volume")) },
        {
            name: "analytics-per-day",
            target: (ctx) => row(ctx.t("socialmedia.analytics.post_sentiment_distribution"), ctx.t("socialmedia.analytics.post_emotion_distribution"))(ctx),
        },
        {
            name: "analytics-distribution",
            target: (ctx) => row(ctx.t("audience_intelligence_shared.charts.sentiment_distribution"), ctx.t("audience_intelligence_shared.charts.emotion_distribution"))(ctx),
        },
        { name: "analytics-word-cloud", target: ({ card, t }) => card(t("audience_intelligence_shared.word_cloud.title")) },
        {
            name: "analytics-country-language",
            target: (ctx) => row(ctx.t("audience_intelligence_shared.charts.country_distribution"), ctx.t("audience_intelligence_shared.charts.language_distribution"))(ctx),
        },
        // Own Pages: its audience, its own number cards and when posts do best
        { name: "analytics-own-pages-page", url: OWN_PAGES_URL, prepare: (ctx) => openWithDates(ctx, "analytics") },
        {
            name: "analytics-own-pages-audience",
            target: ({ card, t }) => card(t("own_page.analytics.audience.followers")),
        },
        {
            name: "analytics-own-pages-best-times",
            target: (ctx) => row(ctx.t("own_page.aggregated_top_posts_per_hour"), ctx.t("own_page.top_posts_per_day_of_week"))(ctx),
        },
    ],
});
