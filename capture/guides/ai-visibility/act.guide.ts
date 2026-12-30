import { defineGuide } from "../../types.js";
import { URLS, openScreen } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/ai-visibility/act",
    shots: [
        { name: "act", url: URLS.aiVisibility, prepare: openScreen("sidebar_buttons.geo_act") },
    ],
});
