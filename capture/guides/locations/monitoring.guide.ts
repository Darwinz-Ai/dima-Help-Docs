import { defineGuide } from "../../types.js";
import { locationsUrl } from "./shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/locations/monitoring",
    shots: [
        { name: "monitor-page", url: locationsUrl("monitor") },
        {
            name: "monitor-search-and-dates",
            highlight: ({ page, t }) =>
                page
                    .getByPlaceholder(t("locations.common.search_placeholder"))
                    .locator("xpath=ancestor::div[contains(@class,'justify-between')][1]"),
        },
        {
            name: "monitor-ai-insights",
            highlight: ({ page, t }) =>
                page
                    .getByText(t("locations.monitor.insights_title"), { exact: true })
                    .first()
                    .locator("xpath=ancestor::*[contains(@class,'border')][1]"),
        },
        {
            name: "monitor-branch-list",
            highlight: ({ page, t }) =>
                page
                    .getByRole("textbox", { name: t("locations.monitor.find_branch") })
                    // The nearest box around the search that also holds the "All branches" row
                    .locator(`xpath=ancestor::*[contains(@class,'border')][.//*[normalize-space(text())="${t("locations.common.all_branches")}"]][1]`),
        },
        {
            name: "monitor-quick-filters",
            highlight: ({ page, t }) => page.getByRole("button", { name: t("locations.monitor.quick_negative") }).locator("xpath=.."),
        },
        {
            name: "monitor-filters",
            prepare: async ({ page, t }) => {
                await page.getByRole("button", { name: t("locations.filters.title") }).click();
                await page.getByRole("dialog").waitFor();
            },
            target: ({ page }) => page.getByRole("dialog"),
        },
    ],
});
