import { defineGuide } from "../../types.js";
import { URLS, click, openScreen } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/trend-discovery/acting-on-a-trend",
    shots: [
        { name: "draft", url: URLS.trends, prepare: async (ctx) => { await openScreen("sidebar_buttons.trend_analysis_explore")(ctx); await click("trend_analysis.act.button", 3_000)(ctx); } },
    ],
});
