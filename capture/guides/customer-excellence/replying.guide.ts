import { defineGuide } from "../../types.js";
import { URLS, click } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/customer-excellence/replying",
    shots: [
        { name: "reply", url: URLS.customerExcellence("listen"), prepare: click("customer_excellence.listen.act.quick.reply", 3_000) },
        {
            name: "several-replies",
            url: URLS.customerExcellence("listen"),
            prepare: async (ctx) => {
                const { page, t } = ctx;
                const cards = page.locator("[class*='group/card']");
                for (const index of [1, 2, 3]) {
                    await cards.nth(index).getByRole("checkbox").first().dispatchEvent("click");
                    await page.waitForTimeout(400);
                }
                // The button's label ends with how many are ticked
                const act = t("customer_excellence.listen.act.trigger").replace(/<.*/, "").trim();
                await page.getByRole("button", { name: act }).first().click();
                await page.waitForTimeout(1_500);
                await page.getByRole("dialog").last().getByText(t("customer_excellence.listen.act.draft.title"), { exact: true }).first().click();
                await page.waitForTimeout(3_500);
            },
        },
    ],
});
