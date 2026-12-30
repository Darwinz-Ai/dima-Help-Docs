import { defineGuide } from "../../types.js";
import { URLS, click, openFirstDashboard } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/made-for-you/sharing-dashboards",
    shots: [
        {
            name: "share",
            url: URLS.madeForYou,
            prepare: async (ctx) => {
                await openFirstDashboard(ctx);
                await click("made_for_you.view.share.trigger")(ctx);
            },
        },
    ],
});
