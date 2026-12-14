import { defineGuide } from "../../types.js";
import { AI_URL, actionBarButton, openWithDates, postCards, selectPosts, topDialog } from "./shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/common/monitor/deleting-posts-and-recalibrate-relevancy",
    shots: [
        {
            name: "delete-posts-card",
            url: AI_URL,
            prepare: async (ctx) => {
                await openWithDates(ctx, "monitor");
                await postCards(ctx).first().hover();
            },
            highlight: (ctx) => postCards(ctx).first().locator("button:has(svg.tabler-icon-trash)"),
        },
        {
            name: "delete-posts-toolbar",
            prepare: async (ctx) => {
                await selectPosts(ctx, 3);
                await ctx.page.mouse.move(1000, 20);
            },
            highlight: (ctx) => actionBarButton(ctx, "trash"),
        },
        {
            name: "delete-posts-confirm",
            // Opened to show it, then cancelled: nothing is deleted
            prepare: async (ctx) => {
                await actionBarButton(ctx, "trash").click();
                await ctx.page.getByRole("alertdialog").waitFor();
            },
            target: ({ page }) => page.getByRole("alertdialog"),
        },
        {
            name: "recalibrate-button",
            prepare: async ({ page, t }) => {
                await page.getByRole("alertdialog").getByRole("button", { name: t("audience_intelligence_shared.common.cancel") }).click();
                await page.getByRole("alertdialog").waitFor({ state: "detached" });
            },
            highlight: (ctx) => actionBarButton(ctx, "target-arrow"),
        },
        {
            name: "recalibrate-dialog",
            prepare: async (ctx) => {
                await actionBarButton(ctx, "target-arrow").click();
                await topDialog(ctx).waitFor();
            },
            target: topDialog,
        },
    ],
});
