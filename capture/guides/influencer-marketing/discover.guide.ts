import { defineGuide } from "../../types.js";
import { URLS, closeHints } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/influencer-marketing/discover",
    shots: [
        { name: "pool", url: URLS.influencers("discover"), prepare: closeHints },
        { name: "matched", prepare: async ({ page, t }) => page.getByRole("button", { name: new RegExp(`^${t("influencers.discover.matched")}`) }).first().click() },
        {
            name: "details",
            prepare: async ({ page }) => {
                await page.locator('div[role="button"]').filter({ has: page.locator("h3") }).first().click();
                await page.waitForTimeout(2_500);
            },
        },
    ],
});
