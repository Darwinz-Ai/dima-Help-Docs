import { defineGuide } from "../../types.js";
import { GEO_URL, topBar, waitForRecommendations } from "./shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/ai-visibility/overview",
    account: "geo",
    shots: [
        { name: "overview-page", url: GEO_URL, prepare: waitForRecommendations },
        { name: "overview-selectors", highlight: topBar },
        {
            name: "overview-engines",
            prepare: async ({ page, t }) => {
                await page.getByRole("combobox", { name: t("geo.filters.engine") }).click();
                await page.getByRole("listbox").waitFor();
            },
            highlight: ({ page }) => page.getByRole("listbox"),
        },
        {
            name: "overview-scores",
            prepare: async ({ page }) => {
                await page.keyboard.press("Escape");
            },
            target: ({ page, t }) =>
                page
                    .getByText(t("geo.overview.kpi.mention_rate"), { exact: true })
                    .first()
                    .locator(`xpath=ancestor::*[.//*[normalize-space(text())="${t("geo.overview.kpi.positive_mentions")}"]][1]`),
        },
        { name: "overview-topics", target: ({ card, t }) => card(t("geo.overview.topics.title")) },
        { name: "overview-recommendations", target: ({ card, t }) => card(t("geo.overview.recommendations.title")) },
        {
            name: "overview-references",
            prepare: async ({ page, t }) => {
                // The button's accessible name is "8 supporting quotes", so find it by its visible text
                await page.locator("button", { hasText: t("geo.overview.recommendations.references") }).first().click();
                await page.locator("[data-radix-popper-content-wrapper]").waitFor();
            },
            highlight: ({ page }) => page.locator("[data-radix-popper-content-wrapper]").first(),
        },
    ],
});
