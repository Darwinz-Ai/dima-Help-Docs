import { defineGuide } from "../../types.js";
import { URLS, click } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/social-listening/instructions-for-dima",
    shots: [
        { name: "instructions", url: URLS.socialListening("listen"), prepare: click("social_listening.instructions.title") },
    ],
});
