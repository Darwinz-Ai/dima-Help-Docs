import { defineGuide } from "../../types.js";
import { URLS, click } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/social-listening/head-to-head",
    shots: [
        { name: "head-to-head", url: URLS.socialListening("act"), prepare: click("workflows.head_to_head.start", 3_000) },
    ],
});
