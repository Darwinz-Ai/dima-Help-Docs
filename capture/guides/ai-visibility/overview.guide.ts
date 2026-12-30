import { defineGuide } from "../../types.js";
import { URLS, openScreen } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/ai-visibility/overview",
    shots: [
        { name: "overview", url: URLS.aiVisibility, prepare: openScreen("sidebar_buttons.geo_overview") },
    ],
});
