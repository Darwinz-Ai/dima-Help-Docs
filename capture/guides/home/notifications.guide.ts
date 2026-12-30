import { defineGuide } from "../../types.js";
import { URLS, button, openBell } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/home/notifications",
    shots: [
        { name: "bell", url: URLS.home, prepare: openBell },
        {
            name: "bell-settings",
            // Moving off the list closes it, so this goes straight to its button
            prepare: async (ctx) => {
                await button(ctx, "notices.settings").first().click();
                await ctx.page.waitForTimeout(600);
            },
        },
    ],
});
