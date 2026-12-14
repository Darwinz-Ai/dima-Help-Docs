import { defineGuide } from "../../types.js";
import { productsUrl, waitForInsights } from "./shared.js";

const openFilters = async ({ page, t }: { page: import("playwright").Page; t: (key: string) => string }) => {
    await page.getByRole("button", { name: t("products.filters.title") }).click();
    await page.getByRole("dialog").waitFor();
};

export default defineGuide({
    doc: "audience-intelligence/web/e-commerce-reviews/filters",
    shots: [
        {
            name: "filters-top-bar",
            url: productsUrl("monitor"),
            prepare: waitForInsights,
            highlight: ({ page, t }) =>
                page
                    .getByPlaceholder(t("products.common.search_placeholder"))
                    .locator("xpath=ancestor::div[contains(@class,'justify-between')][1]"),
        },
        {
            name: "filters-reviews-tab",
            prepare: openFilters,
            target: ({ page }) => page.getByRole("dialog"),
        },
        {
            name: "filters-products-tab",
            prepare: async ({ page, t }) => {
                await page.getByRole("dialog").getByText(t("products.filters.tab_products"), { exact: true }).first().click();
            },
            target: ({ page }) => page.getByRole("dialog"),
        },
    ],
});
