import { defineGuide } from "../../types.js";
import type { ShotContext } from "../../types.js";
import { GEO_URL } from "./shared.js";

const openDialogTab = async ({ page, t }: ShotContext, key: "prompts" | "topics" | "personas") => {
    if (!(await page.getByRole("dialog").count())) {
        await page.getByRole("button", { name: t("geo.filters.title"), exact: true }).click();
        await page.getByRole("dialog").waitFor();
    }
    await page.getByRole("dialog").getByText(t(`geo.filters.tabs.${key}`), { exact: true }).click();
};

export default defineGuide({
    doc: "audience-intelligence/web/ai-visibility/filters",
    account: "geo",
    shots: [
        {
            name: "filters-button",
            url: GEO_URL,
            highlight: ({ page, t }) => page.getByRole("button", { name: t("geo.filters.title"), exact: true }),
        },
        { name: "filters-prompts-tab", prepare: (ctx) => openDialogTab(ctx, "prompts"), target: ({ page }) => page.getByRole("dialog") },
        { name: "filters-topics-tab", prepare: (ctx) => openDialogTab(ctx, "topics"), target: ({ page }) => page.getByRole("dialog") },
        { name: "filters-personas-tab", prepare: (ctx) => openDialogTab(ctx, "personas"), target: ({ page }) => page.getByRole("dialog") },
        {
            // Unbranded turned off too: no prompt type picked means both are counted
            name: "filters-prompt-type-none",
            prepare: async (ctx) => {
                await openDialogTab(ctx, "prompts");
                await ctx.page.getByRole("dialog").getByRole("button", { name: ctx.t("geo.filters.branded_options.unbranded") }).click();
                await ctx.page.getByText(ctx.t("geo.filters.all_branded_hint")).waitFor();
            },
            target: ({ page }) => page.getByRole("dialog"),
        },
    ],
});
