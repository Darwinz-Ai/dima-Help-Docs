import { defineGuide } from "../../types.js";
import { URLS, button, openFirstDashboard } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/made-for-you/creating-charts",
    shots: [
        {
            name: "new-chart",
            url: URLS.madeForYou,
            prepare: async (ctx) => {
                await openFirstDashboard(ctx);
                // The first Create is the one at the top of dima
                await button(ctx, "made_for_you.view.create").last().click();
                await ctx.page.waitForTimeout(1_500);
            },
        },
    ],
});
