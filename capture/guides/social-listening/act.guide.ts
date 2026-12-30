import { defineGuide } from "../../types.js";
import { URLS } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/social-listening/act",
    shots: [
        { name: "act", url: URLS.socialListening("act") },
        { name: "find-influencers", prepare: async ({ page, t }) => page.getByRole("button", { name: t("social_listening.act.influencers.title") }).first().click() },
    ],
});
