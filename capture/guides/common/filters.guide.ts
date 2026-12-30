import { defineGuide } from "../../types.js";
import { URLS, click } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/common/filters",
    shots: [
        { name: "filters-social-listening", url: URLS.socialListening("listen"), prepare: click("audience_intelligence_shared.filters.filter_button") },
        { name: "filters-customer-excellence", url: URLS.customerExcellence("listen"), prepare: click("customer_excellence.listen.filters.title") },
        { name: "advanced-search", url: URLS.customerExcellence("listen"), prepare: click("shared.advanced_search_dialog.trigger_label") },
    ],
});
