import { defineGuide } from "../../types.js";
import { URLS, click } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/social-listening/people-ready-to-buy",
    shots: [
        { name: "people-ready-to-buy", url: URLS.socialListening("act"), prepare: click("workflows.buyers.start", 3_000) },
    ],
});
