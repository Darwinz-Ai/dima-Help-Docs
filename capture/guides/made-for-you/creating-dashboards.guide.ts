import { defineGuide } from "../../types.js";
import { URLS, click, openFirstDashboard } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/made-for-you/creating-dashboards",
    shots: [
        { name: "templates", url: URLS.madeForYou, prepare: click("custom_dashboards.add_dashboard", 2_500) },
        { name: "dashboard", url: URLS.madeForYou, prepare: openFirstDashboard },
    ],
});
