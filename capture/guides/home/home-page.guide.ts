import { defineGuide } from "../../types.js";
import { URLS, click, closeHints } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/home/home-page",
    shots: [
        { name: "home", url: URLS.home, prepare: closeHints },
        { name: "home-workspace", prepare: async ({ page, t }) => page.getByRole("heading", { name: t("home.workspace.title"), exact: true }).first().evaluate((el) => el.scrollIntoView({ block: "start" })) },
        { name: "preferences", url: URLS.home, prepare: click("profile.start") },
    ],
});
