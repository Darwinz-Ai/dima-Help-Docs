import type { ShotContext } from "../types.js";

/** The modules' pages. Their screens are in the address, except Trend Discovery's and AI Visibility's. */
export const URLS = {
    home: "/home",
    workspace: "/workspace",
    socialListening: (tab: string) => `/social-listening?tab=${tab}`,
    customerExcellence: (tab: string) => `/customer-excellence?tab=${tab}`,
    influencers: (tab: string) => `/influencers?tab=${tab}`,
    trends: "/trend-analysis",
    aiVisibility: "/geo",
    madeForYou: "/made-for-you",
    manage: (page: string) => `/manage/${page}`,
} as const;

/** A button by its label in the app's messages. */
export const button = ({ page, t }: ShotContext, key: string) => page.getByRole("button", { name: t(key), exact: true });

/** The window that's open. */
export const dialog = ({ page }: ShotContext) => page.getByRole("dialog").last();

/** Hints that show once and would cover the picture. */
export async function closeHints(ctx: ShotContext) {
    for (const key of ["social_listening.act.tip.done", "customer_excellence.listen.act.steps.done", "influencers.discover.tip.done", "influencers.discover.tip.next"]) {
        let label: string;
        try {
            label = ctx.t(key);
        } catch {
            continue;
        }
        const hint = ctx.page.getByRole("button", { name: label, exact: true });
        for (let i = 0; i < 3 && (await hint.count()); i++) {
            await hint.first().click({ timeout: 2_000 }).catch(() => {});
            await ctx.page.waitForTimeout(300);
        }
    }
    // Off the page's content, so nothing shows its hover state
    await ctx.page.mouse.move(700, 24);
}

/** Opens one of a module's screens from its own menu, for the modules that don't keep it in the address. */
export const openScreen = (key: string) => async (ctx: ShotContext) => {
    // .last(): a module's own menu comes after the main one
    await button(ctx, key).last().click();
    await ctx.page.waitForTimeout(2_500);
    await closeHints(ctx);
};

/** Opens something from the Create menu at the top. */
export const openCreate = (key?: string) => async (ctx: ShotContext) => {
    await button(ctx, "create_menu.create").first().click();
    if (key) await ctx.page.getByRole("menuitem", { name: ctx.t(key) }).first().click();
    await ctx.page.waitForTimeout(1_500);
};

/** Clicks a button, then waits for what it opens. */
export const click = (key: string, wait = 1_200) => async (ctx: ShotContext) => {
    await closeHints(ctx);
    await button(ctx, key).first().click();
    await ctx.page.waitForTimeout(wait);
};

/** Opens one of a page's ready-made dashboards, in Understand. */
export const openDashboard = (key: string) => async (ctx: ShotContext) => {
    await ctx.page.getByRole("tab", { name: ctx.t(key) }).first().click();
    await ctx.page.waitForTimeout(2_500);
};

/** Opens a saved schedule or the form to make one, in Ask dima's Reports. */
export const openReports = openCreate("create_menu.report.title");

/** Opens the notifications at the top. */
export async function openBell({ page, t }: ShotContext) {
    // The bell has no name of its own: it's the second one after Workspace, past the help button
    const buttons = page.getByRole("banner").getByRole("button");
    const labels = await buttons.allTextContents();
    const workspace = labels.findIndex((label) => label.startsWith(t("home.workspace.title")));
    await buttons.nth(workspace + 2).click();
    await page.waitForTimeout(1_200);
}

/** Opens Ask dima beside the page. Its button is hidden in the pictures, so it's pressed from the page. */
export async function openChat({ page, t }: ShotContext) {
    await page.evaluate((label) => {
        const all = [...document.querySelectorAll("button")];
        all.filter((el) => el.textContent?.trim() === label).pop()?.click();
    }, t("sidebar_buttons.ask_dima"));
    await page.waitForTimeout(2_000);
}

/** Ticks two posts in Listen, so the bar with what to do with them shows. */
export async function selectTwo(ctx: ShotContext) {
    await closeHints(ctx);
    // The first box is the page's own
    for (const index of [1, 2]) await ctx.page.getByRole("checkbox").nth(index).click({ force: true });
    await ctx.page.waitForTimeout(1_000);
}

/** Ticks two customers, then opens Act on selected. */
export async function selectCustomers(ctx: ShotContext) {
    await closeHints(ctx);
    const boxes = ctx.page.getByRole("checkbox", { name: ctx.t("customer_excellence.listen.act.select") });
    for (const index of [0, 0]) await boxes.and(ctx.page.locator('[aria-checked="false"], [data-state="unchecked"]')).nth(index).click({ force: true });
    await ctx.page.waitForTimeout(800);
}

/** Opens the first dashboard on the Made for You page. */
export async function openFirstDashboard({ page }: ShotContext) {
    await page.locator('a[href*="/made-for-you/view/"]').first().click();
    await page.waitForURL(/made-for-you\/view/);
    await page.waitForTimeout(8_000);
}

/** The example inside the tracker's window names real companies. Guides only show invented ones. */
export async function inventBrands({ page }: ShotContext) {
    await page.evaluate(() => {
        const names: [RegExp, string][] = [[/jarir( bookstore)?/gi, "Palm Market"], [/amazon/gi, "Dar & Oak"], [/noon/gi, "Nest Corner"], [/جرير/g, "سوق النخيل"], [/أمازون/g, "دار وأوك"], [/نون/g, "نست كورنر"]];
        const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (texts.nextNode()) {
            const node = texts.currentNode;
            for (const [from, to] of names) if (node.nodeValue) node.nodeValue = node.nodeValue.replace(from, to);
        }
    });
}
