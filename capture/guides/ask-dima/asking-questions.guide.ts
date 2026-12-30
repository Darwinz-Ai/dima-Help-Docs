import { defineGuide } from "../../types.js";
import { URLS, openChat } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/ask-dima/asking-questions",
    shots: [
        { name: "ask-from-home", url: URLS.home },
        { name: "chat", url: URLS.socialListening("overview"), prepare: openChat },
    ],
});
