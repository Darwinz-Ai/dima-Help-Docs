import { defineGuide } from "../../types.js";
import { URLS, click, dialog, openReports } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/ask-dima/building-reports",
    shots: [
        { name: "reports-window", url: URLS.home, prepare: openReports },
        { name: "report-from-posts", url: URLS.socialListening("listen"), prepare: async (ctx) => { await click("social_listening.act.title")(ctx); await dialog(ctx).getByRole("button", { name: ctx.t("social_listening.act.report.title") }).first().click(); } },
    ],
});
