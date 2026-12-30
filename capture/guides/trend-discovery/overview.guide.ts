import { defineGuide } from "../../types.js";
import { URLS, openScreen } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/trend-discovery/overview",
    shots: [
        { name: "overview", url: URLS.trends, prepare: openScreen("sidebar_buttons.trend_analysis_overview") },
    ],
});
