import { defineGuide } from "../../types.js";
import { AI_URL, actionBar, actionBarButton, openMenu, openWithDates, postCards, topBar } from "./shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/common/monitor",
    shots: [
        { name: "monitor-page", url: AI_URL, prepare: (ctx) => openWithDates(ctx, "monitor") },
        {
            name: "monitor-tabs",
            // The module's own menu in the sidebar: Overview, Monitor, Analytics, Users
            highlight: ({ page, t }) =>
                page
                    .getByRole("button", { name: t("sidebar_buttons.monitor"), exact: true })
                    .last()
                    .locator(`xpath=ancestor::*[.//button[normalize-space(.)="${t("sidebar_buttons.user")}"]][1]`),
        },
        { name: "monitor-top-bar", highlight: topBar },
        {
            name: "monitor-numbers",
            target: ({ page, t }) =>
                page
                    .getByText(t("audience_intelligence_shared.metrics.reach"), { exact: true })
                    .first()
                    .locator(`xpath=ancestor::*[.//*[normalize-space(text())="${t("audience_intelligence_shared.metrics.engagement")}"]][1]`),
        },
        { name: "monitor-action-bar", highlight: actionBar },
        {
            name: "monitor-view-settings",
            prepare: async (ctx) => {
                await actionBarButton(ctx, "eye-cog").click();
                await openMenu(ctx).waitFor();
            },
            highlight: openMenu,
        },
        {
            name: "monitor-key-themes",
            prepare: async ({ page, t }) => {
                await page.keyboard.press("Escape");
                await page.getByText(t("audience_intelligence_shared.post_summary.content_summary"), { exact: true }).click();
                // The key themes are written by AI when you open them
                await page.getByText(t("audience_intelligence_shared.post_summary.loading_summary")).waitFor({ state: "detached", timeout: 150_000 });
            },
            highlight: ({ page, t }) =>
                page
                    .getByText(t("audience_intelligence_shared.post_summary.content_summary"), { exact: true })
                    .locator("xpath=ancestor::div[contains(@class,'bg-background') and contains(@class,'transition-all')][1]"),
        },
        {
            name: "monitor-post-card",
            prepare: async ({ page, t }) => {
                // Close the key themes again
                await page.getByText(t("audience_intelligence_shared.post_summary.content_summary"), { exact: true }).click();
                await page.mouse.move(1000, 20);
            },
            target: (ctx) => postCards(ctx).first(),
        },
        {
            name: "monitor-post-details",
            prepare: async (ctx) => {
                // Clicking a card's header opens it beside the feed
                await postCards(ctx).first().click({ position: { x: 150, y: 30 } });
                await ctx.page.getByText(ctx.t("audience_intelligence_shared.panels.post_details"), { exact: true }).first().waitFor();
            },
            highlight: ({ page, t }) =>
                page
                    .getByText(t("audience_intelligence_shared.panels.post_details"), { exact: true })
                    .first()
                    .locator("xpath=ancestor::div[contains(@class,'border-l')][1]"),
        },
    ],
});
