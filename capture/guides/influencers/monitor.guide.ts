import { defineGuide } from "../../types.js";
import type { ShotContext } from "../../types.js";
import { contentBar, influencersUrl, openWithDates } from "./shared.js";

/** The feed: the box holding the Posts and Stories buttons and the cards under them. */
export const feed = ({ page, t }: ShotContext) =>
    page
        .getByRole("button", { name: t("influencers.monitor.content_kinds.post"), exact: true })
        .locator("xpath=ancestor::div[contains(@class,'rounded-b-dima')][1]");

/** Scrolls the feed to the top of the page; the replies beside it fold into a strip, so wait for the page to settle. */
export async function scrollToFeed(ctx: ShotContext) {
    await feed(ctx).evaluate((el) => el.scrollIntoView({ block: "start" }));
    await ctx.page.waitForTimeout(1500);
}

/** The first post or story card in the feed. */
export const firstCard = (ctx: ShotContext) => feed(ctx).locator("div.rounded-dima.border-muted").first();

/** Opens the first card's details beside the feed. */
export async function openFirstCard(ctx: ShotContext, titleKey: string) {
    await firstCard(ctx).click({ position: { x: 200, y: 12 } });
    await ctx.page.getByText(ctx.t(titleKey), { exact: true }).locator("visible=true").first().waitFor();
    await ctx.page.waitForTimeout(1500);
}

/** The details panel beside the feed (its header and what scrolls under it). */
export const detailsPanel = ({ page, t }: ShotContext, titleKey: string) =>
    page
        .getByText(t(titleKey), { exact: true })
        .locator("visible=true")
        .first()
        .locator("xpath=ancestor::div[contains(@class,'h-[calc(100dvh')][1]");

export default defineGuide({
    doc: "audience-intelligence/web/influencers/monitor",
    shots: [
        { name: "monitor-page", url: influencersUrl("monitor"), prepare: openWithDates },
        { name: "monitor-bar", highlight: contentBar },
        { name: "monitor-brief", highlight: ({ card, t }) => card(t("influencers.monitor.brief.title")) },
        {
            name: "monitor-toolbar",
            highlight: ({ page, t }) =>
                page
                    .getByRole("button", { name: t("influencers.monitor.content_kinds.post"), exact: true })
                    // The bar stays at the top of the feed as it scrolls
                    .locator("xpath=ancestor::div[contains(@class,'sticky')][1]"),
        },
        { name: "monitor-feed", prepare: scrollToFeed, highlight: feed },
        {
            name: "monitor-post-details",
            prepare: (ctx) => openFirstCard(ctx, "influencers.monitor.post_details"),
            highlight: (ctx) => detailsPanel(ctx, "influencers.monitor.post_details"),
        },
    ],
});
