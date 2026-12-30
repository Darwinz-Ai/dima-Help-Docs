import { defineGuide } from "../../types.js";
import { URLS, click, selectTwo } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/common/changing-posts",
    shots: [
        { name: "selected-posts", url: URLS.socialListening("listen"), prepare: selectTwo },
        { name: "not-relevant", prepare: click("social_listening.selection.not_relevant", 600) },
    ],
});
