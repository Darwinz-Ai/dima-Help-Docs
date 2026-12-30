import { defineGuide } from "../../types.js";
import { URLS, openDashboard, openScreen } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/ai-visibility/understand",
    shots: [
        { name: "how-ai-sees-you", url: URLS.aiVisibility, prepare: openScreen("sidebar_buttons.geo_understand") },
        { name: "where-you-show-up", prepare: openDashboard("geo.understand.dashboards.presence.title") },
    ],
});
