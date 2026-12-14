import { defineGuide } from "../../types.js";
import { AI_URL, actionBar, actionBarButton, openMenu, openWithDates, postCards, selectPosts, topDialog } from "./shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/common/monitor/bulk-actions",
    shots: [
        {
            name: "bulk-actions-select",
            url: AI_URL,
            prepare: async (ctx) => {
                await openWithDates(ctx, "monitor");
                await selectPosts(ctx, 3);
                await ctx.page.mouse.move(1000, 20);
            },
            highlight: (ctx) => postCards(ctx).first(),
        },
        { name: "bulk-actions-toolbar", highlight: actionBar },
        {
            name: "bulk-actions-select-menu",
            prepare: async (ctx) => {
                await actionBarButton(ctx, "caret-down-filled").click();
                await openMenu(ctx).waitFor();
            },
            highlight: openMenu,
        },
        {
            name: "bulk-actions-page-selected",
            prepare: async ({ page }) => {
                await page.keyboard.press("Escape");
                await page.locator("#select-all").click();
            },
            highlight: ({ page, t }) =>
                page
                    .getByText(t("audience_intelligence_shared.action_buttons.add_selection_to_collection"), { exact: true })
                    .locator("xpath=ancestor::div[contains(@class,'mt-3')][1]"),
        },
        {
            name: "bulk-actions-dialog",
            prepare: async (ctx) => {
                await actionBarButton(ctx, "dots-vertical").click();
                await topDialog(ctx).waitFor();
            },
            target: topDialog,
        },
        {
            name: "bulk-actions-labels",
            prepare: async (ctx) => {
                await topDialog(ctx).getByText(ctx.t("audience_intelligence_shared.bulk_actions.label_as"), { exact: true }).click();
                await topDialog(ctx).getByText(ctx.t("audience_intelligence_shared.bulk_labels.assign_labels"), { exact: true }).click();
            },
            target: topDialog,
        },
        {
            name: "bulk-actions-create-label",
            prepare: async (ctx) => {
                await topDialog(ctx).locator("button:has(svg.tabler-icon-plus)").click();
                await ctx.page.getByRole("dialog").filter({ hasText: ctx.t("audience_intelligence_shared.create_label.title") }).waitFor();
            },
            target: ({ page, t }) => page.getByRole("dialog").filter({ hasText: t("audience_intelligence_shared.create_label.title") }),
        },
    ],
});
