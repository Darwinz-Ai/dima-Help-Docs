import { defineGuide } from "../../types.js";
import { URLS, closeHints, openDashboard } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/social-listening/understand",
    shots: [
        { name: "brand-health", url: URLS.socialListening("understand"), prepare: closeHints },
        { name: "competitors", prepare: openDashboard("social_listening.understand.dashboards.competitors.title") },
    ],
});
