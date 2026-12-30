import { defineGuide } from "../../types.js";
import { URLS, click } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/influencer-marketing/adding-influencers",
    shots: [
        { name: "add-by-link", url: URLS.influencers("discover"), prepare: click("influencers.connect_influencer.trigger_label") },
        { name: "add-many", url: URLS.influencers("discover"), prepare: click("bulk_add.open") },
    ],
});
