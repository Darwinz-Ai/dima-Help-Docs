import { defineGuide } from "../../types.js";
import { URLS, closeHints } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/social-listening/listen",
    shots: [
        { name: "listen", url: URLS.socialListening("listen"), prepare: closeHints },
        {
            name: "comments",
            prepare: async ({ page }) => {
                const comments = page.locator("[data-own-clicks]").nth(1);
                await comments.getByRole("button").first().click();
                await page.waitForTimeout(1_500);
                await comments.evaluate((element) => element.scrollIntoView({ block: "center" }));
                await page.waitForTimeout(700);
            },
        },
    ],
});
