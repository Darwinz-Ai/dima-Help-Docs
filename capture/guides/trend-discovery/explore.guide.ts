import { defineGuide } from "../../types.js";
import { URLS, click, openScreen } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/trend-discovery/explore",
    shots: [
        { name: "market-trends", url: URLS.trends, prepare: openScreen("sidebar_buttons.trend_analysis_explore") },
        { name: "country-trends", prepare: click("trend_analysis.source.country", 2_500) },
    ],
});
