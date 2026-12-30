import { defineGuide } from "../../types.js";
import { URLS, openScreen } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/ai-visibility/listen",
    shots: [
        { name: "listen", url: URLS.aiVisibility, prepare: openScreen("sidebar_buttons.geo_listen") },
    ],
});
