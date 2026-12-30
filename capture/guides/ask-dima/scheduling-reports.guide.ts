import { defineGuide } from "../../types.js";
import { URLS, click, openReports } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/ask-dima/scheduling-reports",
    shots: [
        { name: "scheduled", url: URLS.home, prepare: openReports },
        { name: "schedule-form", prepare: click("reports_window.saved.schedule") },
    ],
});
