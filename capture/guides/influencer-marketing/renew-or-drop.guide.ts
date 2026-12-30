import { defineGuide } from "../../types.js";
import { URLS, openDashboard } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/influencer-marketing/renew-or-drop",
    shots: [
        { name: "renew-or-drop", url: URLS.influencers("understand"), prepare: openDashboard("influencers.understand.dashboards.renew.title") },
    ],
});
