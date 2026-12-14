import { defineGuide, type ShotContext } from "../../types.js";
import { AI_URL, actionBarButton, openMenu, openWithDates, selectPosts, topDialog } from "./shared.js";

// The Download Report button and the arrow beside it
const reportButtons = ({ page, t }: ShotContext) =>
    page.locator("button", { hasText: t("audience_intelligence_shared.export.download_report") }).first().locator("xpath=..");

export default defineGuide({
    doc: "audience-intelligence/web/common/monitor/download-report",
    shots: [
        {
            // The collection is kept in this browser only; nothing is saved on the server
            name: "download-report-add",
            url: AI_URL,
            prepare: async (ctx) => {
                await openWithDates(ctx, "monitor");
                await selectPosts(ctx, 3);
                await actionBarButton(ctx, "download").click();
                await openMenu(ctx).waitFor();
            },
            highlight: openMenu,
        },
        {
            name: "download-report-button",
            prepare: async (ctx) => {
                await openMenu(ctx).getByText(ctx.t("audience_intelligence_shared.collection_menu.add_to_collection"), { exact: true }).click();
                await ctx.page.mouse.move(1000, 20);
            },
            highlight: reportButtons,
        },
        {
            name: "download-report-dialog",
            prepare: async (ctx) => {
                await ctx.page.locator("button", { hasText: ctx.t("audience_intelligence_shared.export.download_report") }).first().click();
                await topDialog(ctx).waitFor();
            },
            target: topDialog,
        },
        {
            name: "download-report-send",
            // Opened to show it, then closed: nothing is sent
            prepare: async (ctx) => {
                await topDialog(ctx).getByRole("button", { name: ctx.t("audience_intelligence_shared.export.table") }).click();
                await ctx.page.getByRole("dialog").filter({ hasText: ctx.t("audience_intelligence_shared.send_confirmation.title") }).waitFor();
            },
            target: ({ page, t }) => page.getByRole("dialog").filter({ hasText: t("audience_intelligence_shared.send_confirmation.title") }),
        },
        {
            name: "download-report-quick-export",
            prepare: async (ctx) => {
                const send = ctx.page.getByRole("dialog").filter({ hasText: ctx.t("audience_intelligence_shared.send_confirmation.title") });
                await send.getByRole("button", { name: ctx.t("audience_intelligence_shared.common.cancel"), exact: true }).click();
                await send.waitFor({ state: "detached" });
                await ctx.page.keyboard.press("Escape");
                await ctx.page.getByRole("dialog").waitFor({ state: "detached" });
                await reportButtons(ctx).locator('button[aria-haspopup="menu"]').click();
                await openMenu(ctx).waitFor();
            },
            highlight: openMenu,
        },
    ],
});
