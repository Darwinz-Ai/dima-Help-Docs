import { defineGuide } from "../../types.js";
import { AI_URL, openWithDates, postCards } from "./shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/common/monitor/pinning-posts",
    shots: [
        {
            // Never clicked: nothing is pinned
            name: "pinning-posts-star",
            url: AI_URL,
            prepare: async (ctx) => {
                await openWithDates(ctx, "monitor");
            },
            highlight: (ctx) => postCards(ctx).first().locator("button:has(svg[class*='tabler-icon-star'])"),
        },
    ],
});
