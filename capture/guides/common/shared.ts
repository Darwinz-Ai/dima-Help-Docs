import type { ShotContext } from "../../types.js";

// Audience Intelligence, Groups and Own Pages share these guides. They're shot in Audience Intelligence,
// where the demo account has the most data; the parts only Groups has are shot on the groups account.
export const AI_URL = "/audience-intelligence-2";
export const OWN_PAGES_URL = "/own-pages-2";
// Groups is shot on its own account (account: "groups"), as the demo account has no groups
export const GROUPS_URL = "/groups-2";

// The tab and the dates aren't part of these pages' URLs, so they're picked on the page.
// A fixed, past period so the numbers don't move between runs; move it forward when the guides should show newer data.
const FROM = { year: 2026, month: 11, day: 1 };
const TO = { year: 2026, month: 11, day: 30 };

type Tab = "monitor" | "analytics";

/** Opens a tab from the module's menu in the sidebar. */
export async function openTab({ page, t }: ShotContext, tab: Tab) {
    // .last(): the module's menu comes after the main sidebar
    await page.getByRole("button", { name: t(`sidebar_buttons.${tab}`), exact: true }).last().click();
}

/** The date button at the top of the page; it always shows the period, e.g. "Nov 01, 2026 - Nov 30, 2026". */
export const dateButton = ({ page }: ShotContext) => page.getByRole("button", { name: /\d{4}\s*-\s*\w+/ }).first();

/** The date picker once it's open. */
export const datePicker = ({ page }: ShotContext) => page.locator("[data-radix-popper-content-wrapper]").last();

/** Types the fixed period into the date picker's boxes and applies it. */
export async function setDates(ctx: ShotContext) {
    const { page, t } = ctx;
    await dateButton(ctx).click();
    const picker = datePicker(ctx);
    await picker.waitFor();
    const field = (index: number, placeholder: string) => picker.getByPlaceholder(placeholder, { exact: true }).nth(index);
    for (const [index, date] of [FROM, TO].entries()) {
        await field(index, "YYYY").fill(String(date.year));
        await field(index, "M").fill(String(date.month));
        await field(index, "D").fill(String(date.day));
    }
    await picker.getByRole("button", { name: t("dates.setDate"), exact: true }).click();
    await picker.waitFor({ state: "hidden" });
}

/** Opens a module tab with the fixed period. */
export async function openWithDates(ctx: ShotContext, tab: Tab) {
    await openTab(ctx, tab);
    await ctx.page.getByRole("button", { name: ctx.t("shared.advanced_search_dialog.trigger_label") }).first().waitFor();
    await setDates(ctx);
    // Off the posts, so no card shows its hover state
    await ctx.page.mouse.move(1000, 20);
}

/** The bar at the top: Advanced Search, dates, sync, Filter and Download Report. */
export const topBar = ({ page, t }: ShotContext) =>
    page
        .getByRole("button", { name: t("shared.advanced_search_dialog.trigger_label") })
        .first()
        .locator(`xpath=ancestor::div[.//button[contains(normalize-space(.),"${t("audience_intelligence_shared.export.download_report")}")]][1]`);

/** Monitor's bar between the number cards and the posts: select, view, sort, the selection's actions, pages. */
export const actionBar = ({ page }: ShotContext) =>
    page.locator("#select-all").locator("xpath=ancestor::div[contains(@class,'sticky')][1]");

/** The post cards in Monitor, in grid view. */
export const postCards = ({ page }: ShotContext) =>
    page.locator("div.group.relative.rounded-dima").filter({ has: page.getByRole("checkbox") });

/** Ticks the first `count` posts. */
export async function selectPosts(ctx: ShotContext, count: number) {
    for (let i = 0; i < count; i++) {
        const card = postCards(ctx).nth(i);
        await card.hover();
        await card.getByRole("checkbox").click();
    }
    await scrollToTop(ctx);
}

/** Back to the top of the page, e.g. after ticking posts further down. */
export async function scrollToTop({ page }: ShotContext) {
    await page.evaluate(() => document.querySelectorAll("*").forEach((el) => el.scrollTop > 0 && (el.scrollTop = 0)));
    await page.mouse.move(1000, 20);
}

/** A button in Monitor's bar, found by its Tabler icon, e.g. "trash" or "target-arrow". */
export const actionBarButton = (ctx: ShotContext, icon: string) => actionBar(ctx).locator(`button:has(svg.tabler-icon-${icon})`).first();

/** The menu or dropdown that's open. */
export const openMenu = ({ page }: ShotContext) => page.getByRole("menu").last();

/** The dialog that's open on top. */
export const topDialog = ({ page }: ShotContext) => page.getByRole("dialog").last();
