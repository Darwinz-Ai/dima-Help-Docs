import type { Locator } from "playwright";
import type { ShotContext } from "../../types.js";

// Monitor and Analytics keep their dates in the page, not the URL, so each shot that opens them sets
// a fixed, past period with the date picker. Jun–Nov 2026 is when the demo account's matched
// influencers have both posts and stories; move it forward when the guides should show newer data.
const FROM = { month: 6, day: 1, year: 2026 };
const TO = { month: 11, day: 30, year: 2026 };

export const influencersUrl = (tab: "overview" | "discover" | "monitor" | "analytics") => `/influencers?tab=${tab}`;

/** Search, dates and Filter: the bar at the top of Monitor and Analytics. */
export const contentBar = ({ page, t }: ShotContext) =>
    page
        .getByPlaceholder(t("influencers.monitor.search_post_text"))
        .locator(`xpath=ancestor::div[.//button[normalize-space(.)="${t("influencers.monitor.filter_btn")}"]][1]`);

/** Picks the fixed period in the date picker of Monitor or Analytics. */
export async function setDates(ctx: ShotContext) {
    const { page, t } = ctx;
    await page
        .getByPlaceholder(t("influencers.monitor.search_post_text"))
        .locator("xpath=ancestor::div[.//button[@aria-haspopup='dialog']][1]//button[@aria-haspopup='dialog']")
        .first()
        .click();
    // Years first, so the dates never pass each other on the way
    const fields: [string, number, number][] = [
        ["YYYY", 0, FROM.year], ["M", 0, FROM.month], ["D", 0, FROM.day],
        ["YYYY", 1, TO.year], ["M", 1, TO.month], ["D", 1, TO.day],
    ];
    for (const [placeholder, nth, value] of fields) {
        const input = page.getByPlaceholder(placeholder, { exact: true }).nth(nth);
        await input.fill(String(value));
        await input.press("Tab");
    }
    await page.getByRole("button", { name: t("dates.setDate") }).click();
    await page.waitForTimeout(1500);
}

/** AI-written insights load after the page, up to 2 minutes each. */
export async function waitForAi({ page, t }: ShotContext) {
    const writing = page.getByText(t("shared.insight_card.writing"));
    await page.waitForTimeout(1000);
    for (let i = 0; i < 300 && (await writing.count()); i++) await page.waitForTimeout(500);
}

/** Opens Monitor or Analytics on the fixed period, with AI insights written. */
export const openWithDates = async (ctx: ShotContext) => {
    await setDates(ctx);
    await ctx.page.waitForLoadState("networkidle", { timeout: 20_000 }).catch(() => {});
    await waitForAi(ctx);
};

/** A card whose title has a placeholder in it, e.g. "Suggested for {brand}". */
export const cardMatching = ({ page }: ShotContext, label: string): Locator => {
    const pattern = new RegExp("^" + label.split(/\{[^}]+\}/).map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(".+") + "$");
    return page
        .getByText(pattern)
        .first()
        .locator("xpath=ancestor::*[contains(@class,'rounded-dima') and contains(@class,'border')][1]");
};

/** Discover's two sides: the pool first, then matched, in every locale. */
export const discoverSide = ({ page }: ShotContext, side: "pool" | "matched") =>
    page.locator("section[data-discover-section]").nth(side === "pool" ? 0 : 1);

/** Scrolls Discover so its two sides fill the page. */
export async function pinDiscoverSplit({ page }: ShotContext) {
    await page.locator("section[data-discover-section]").first().evaluate((el) => el.closest(".sticky")?.scrollIntoView({ block: "start" }));
    await page.waitForTimeout(800);
}

/** Dialogs taller than their box open scrolled; start them at the top, title in view. */
export async function scrollDialogToTop({ page }: Pick<ShotContext, "page">) {
    await page.waitForTimeout(500);
    await page.getByRole("dialog").evaluate((dialog) => {
        for (const el of [dialog, ...dialog.querySelectorAll("*")]) if (el.scrollTop) el.scrollTop = 0;
    });
}
