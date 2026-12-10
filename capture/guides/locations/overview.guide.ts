import { defineGuide } from "../../types.js";
import { locationsUrl } from "./shared.js";

// The Overview tab always shows the last 30 days, so these shots change as new reviews come in.
export default defineGuide({
    doc: "audience-intelligence/web/locations/overview",
    shots: [
        { name: "overview-page", url: locationsUrl("overview") },
        {
            name: "overview-highlights",
            target: ({ card, t }) => card(t("locations.overview.lowest_rated")).locator("xpath=.."),
        },
        { name: "overview-latest-reviews", target: ({ card, t }) => card(t("locations.overview.latest_title")) },
        { name: "overview-word-cloud", target: ({ card, t }) => card(t("locations.overview.cloud_title")) },
        { name: "overview-map", target: ({ card, t }) => card(t("locations.overview.map_title")) },
    ],
});
