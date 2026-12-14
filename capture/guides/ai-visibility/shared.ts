import type { ShotContext } from "../../types.js";

// A fixed engine and month so the numbers don't move between runs.
// December 2026 is the newest month of the AI Visibility account, and the first one with a month before it to compare with.
export const GEO_URL = "/geo?engine=gemini&period=2026-12";

/** Opens a tab from the AI Visibility menu in the sidebar (the tab isn't part of the URL). */
export async function openTab({ page, t }: ShotContext, key: "geo_overview" | "geo_what_ai_says" | "geo_trends") {
    // .last(): the main sidebar can have a button with the same name (its Trends module); the AI Visibility menu comes after it
    await page.getByRole("button", { name: t(`sidebar_buttons.${key}`), exact: true }).last().click();
}

/** The recommendations are written by AI and load after the rest of the Overview. */
export async function waitForRecommendations({ page, t }: ShotContext) {
    await page.getByText(t("geo.overview.recommendations.based_on"), { exact: true }).waitFor({ timeout: 150_000 });
}

/** The bar at the top: AI engine, month and Filters. */
export const topBar = ({ page, t }: ShotContext) =>
    page
        .getByRole("combobox", { name: t("geo.filters.engine") })
        .locator(`xpath=ancestor::div[.//button[normalize-space(.)="${t("geo.filters.title")}"]][1]`);
