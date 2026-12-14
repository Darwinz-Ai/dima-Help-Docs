import { defineGuide } from "../../types.js";
import { productsUrl, waitForInsights } from "./shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/e-commerce-reviews/reviews",
    shots: [
        { name: "monitor-page", url: productsUrl("monitor"), prepare: waitForInsights },
        { name: "monitor-ai-insights", highlight: ({ card, t }) => card(t("products.monitor.insights_title")) },
        {
            name: "monitor-product-list",
            highlight: ({ page, t }) =>
                page
                    .getByRole("textbox", { name: t("products.monitor.find_product") })
                    // The nearest box around the search that also holds the "All products" row
                    .locator(`xpath=ancestor::*[contains(@class,'border')][.//*[normalize-space(text())="${t("products.common.all_products")}"]][1]`),
        },
        {
            name: "monitor-review-feed",
            // The feed: the smallest box holding its title and the quick filters
            highlight: ({ page, t }) =>
                page
                    .getByText(t("products.monitor.every_product"), { exact: true })
                    .locator(`xpath=ancestor::*[.//*[normalize-space(text())="${t("products.monitor.quick_negative")}"]][1]`),
        },
        {
            name: "monitor-sort-and-quick-filters",
            highlight: ({ page, t }) =>
                page
                    .getByRole("button", { name: t("products.monitor.quick_negative") })
                    .locator("xpath=ancestor::*[contains(@class,'border-b')][1]"),
        },
        {
            name: "monitor-one-product",
            // Picks the first product in the list; the feed's title becomes its name
            prepare: async ({ page, t }) => {
                const list = page
                    .getByRole("textbox", { name: t("products.monitor.find_product") })
                    .locator(`xpath=ancestor::*[contains(@class,'border')][.//*[normalize-space(text())="${t("products.common.all_products")}"]][1]`);
                await list.locator("button[aria-pressed=false]").first().click();
                // The feed fades while the product's reviews load
                await page.waitForFunction(() => !document.querySelector("ul.opacity-60"), null, { timeout: 30_000 });
            },
            highlight: ({ page, t }) =>
                page
                    .getByRole("button", { name: t("products.monitor.quick_negative") })
                    .locator("xpath=ancestor::*[contains(@class,'border-b')][1]/preceding-sibling::*[1]"),
        },
    ],
});
