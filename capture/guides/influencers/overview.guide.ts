import { defineGuide } from "../../types.js";
import { influencersUrl, waitForAi } from "./shared.js";

// The Overview tab always shows this week, so these shots change as new content comes in.
export default defineGuide({
    doc: "audience-intelligence/web/influencers/overview",
    shots: [
        { name: "overview-page", url: influencersUrl("overview"), prepare: waitForAi },
        { name: "overview-conversation", highlight: ({ card, t }) => card(t("influencers.overview.conversation.title")) },
        { name: "overview-top-content", highlight: ({ card, t }) => card(t("influencers.overview.top_content.title")) },
        { name: "overview-add-influencers", highlight: ({ card, t }) => card(t("influencers.add_influencers.title")) },
        { name: "overview-brand-champions", highlight: ({ card, t }) => card(t("influencers.overview.brand_champions.title")) },
        { name: "overview-momentum", highlight: ({ card, t }) => card(t("influencers.overview.momentum.title")) },
    ],
});
