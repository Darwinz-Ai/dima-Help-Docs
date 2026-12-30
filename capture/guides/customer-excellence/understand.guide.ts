import { defineGuide } from "../../types.js";
import { URLS, openDashboard } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/customer-excellence/understand",
    shots: [
        { name: "customer-sentiment", url: URLS.customerExcellence("understand") },
        { name: "what-to-fix", prepare: openDashboard("customer_excellence.understand.dashboards.fix.title") },
        { name: "follow-up", prepare: openDashboard("customer_excellence.understand.dashboards.follow_up.title") },
    ],
});
