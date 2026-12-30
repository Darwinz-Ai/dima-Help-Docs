import { defineGuide } from "../../types.js";
import { URLS, click, openReports } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/ask-dima/connect-your-ai",
    shots: [
        { name: "connect", url: URLS.home, prepare: async (ctx) => { await openReports(ctx); await click("chatbot.connect.menu")(ctx); } },
    ],
});
