import { defineGuide } from "../../types.js";
import { URLS, click } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/common/act-on-this",
    shots: [
        { name: "act-window", url: URLS.socialListening("listen"), prepare: click("social_listening.act.title") },
    ],
});
