import { defineGuide } from "../../types.js";
import { productsUrl } from "./shared.js";

// The Overview tab always shows the last 30 days, so these shots change as new reviews come in.
export default defineGuide({
    doc: "audience-intelligence/web/e-commerce-reviews/overview",
    shots: [
        { name: "overview-page", url: productsUrl("overview") },
        {
            name: "overview-highlights",
            // The smallest box holding both the first and the last highlight card
            highlight: ({ page, t }) =>
                page
                    .getByText(t("products.overview.highlight_lowest"), { exact: true })
                    .first()
                    .locator(`xpath=ancestor::*[.//*[normalize-space(text())="${t("products.overview.highlight_busiest")}"]][1]`),
        },
        { name: "overview-products-shelf", highlight: ({ card, t }) => card(t("products.overview.shelf_title")) },
        { name: "overview-latest-reviews", highlight: ({ card, t }) => card(t("products.overview.latest_title")) },
        { name: "overview-word-cloud", highlight: ({ card, t }) => card(t("products.overview.cloud_title")) },
    ],
});
