import { defineGuide, type ShotContext } from "../../types.js";
import { AI_URL, OWN_PAGES_URL, openWithDates, topDialog } from "./shared.js";

const filterButton = ({ page, t }: ShotContext) =>
    page.getByRole("button", { name: t("audience_intelligence_shared.filters.filter_button") }).first();

async function openFilterTab(ctx: ShotContext, label: string) {
    await topDialog(ctx).getByText(label, { exact: true }).first().click();
}

export default defineGuide({
    doc: "audience-intelligence/web/common/filters",
    shots: [
        {
            name: "filters-buttons",
            url: AI_URL,
            prepare: (ctx) => openWithDates(ctx, "monitor"),
            // Filter and the button beside it that shows the filters on the page
            highlight: (ctx) =>
                filterButton(ctx).locator(
                    `xpath=ancestor::div[.//button[@aria-label="${ctx.t("audience_intelligence_shared.filters.expand_filters_layout")}"]][1]`,
                ),
        },
        {
            name: "filters-sentiment-emotion",
            prepare: async (ctx) => {
                await filterButton(ctx).click();
                await topDialog(ctx).waitFor();
            },
            target: topDialog,
        },
        { name: "filters-topics", prepare: (ctx) => openFilterTab(ctx, ctx.t("audience_intelligence_shared.filters.Topics")), target: topDialog },
        { name: "filters-platform-type", prepare: (ctx) => openFilterTab(ctx, ctx.t("audience_intelligence_shared.filters.Platform &")), target: topDialog },
        { name: "filters-demographic", prepare: (ctx) => openFilterTab(ctx, ctx.t("audience_intelligence_shared.filters.Demographic")), target: topDialog },
        {
            name: "filters-inline",
            prepare: async ({ page, t }) => {
                await page.keyboard.press("Escape");
                await page.getByRole("button", { name: t("audience_intelligence_shared.filters.expand_filters_layout") }).click();
            },
            highlight: ({ page, t }) =>
                page
                    .getByRole("button", { name: t("audience_intelligence_shared.common.apply"), exact: true })
                    .first()
                    .locator("xpath=ancestor::div[contains(@class,'rounded-dima') and contains(@class,'border')][1]"),
        },
        {
            name: "filters-advanced-search",
            prepare: async (ctx) => {
                await ctx.page.getByRole("button", { name: ctx.t("audience_intelligence_shared.filters.collapse_filters_layout") }).click();
                await ctx.page.getByRole("button", { name: ctx.t("shared.advanced_search_dialog.trigger_label") }).first().click();
                await topDialog(ctx).waitFor();
            },
            target: topDialog,
        },
        {
            name: "filters-advanced-search-labels",
            prepare: (ctx) => openFilterTab(ctx, ctx.t("audience_intelligence_shared.advanced_search_dialog.section_labels")),
            target: topDialog,
        },
        // Own Pages' Platform tab has its pages instead of post types
        {
            name: "filters-own-pages-platform",
            url: OWN_PAGES_URL,
            prepare: async (ctx) => {
                await openWithDates(ctx, "monitor");
                await filterButton(ctx).click();
                await topDialog(ctx).waitFor();
                await openFilterTab(ctx, ctx.t("audience_intelligence_shared.filters.Platform &"));
            },
            target: topDialog,
        },
    ],
});
