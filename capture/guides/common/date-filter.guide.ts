import { defineGuide } from "../../types.js";
import { URLS, closeHints } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/common/date-filter",
    shots: [
        { name: "date-picker", url: URLS.socialListening("listen"), prepare: async (ctx) => { await closeHints(ctx); await ctx.page.getByRole("button", { name: /\d{4}\s*[-–]\s*/ }).first().click(); } },
    ],
});
