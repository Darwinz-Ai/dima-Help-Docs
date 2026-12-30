import { defineGuide } from "../../types.js";
import { URLS } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/workspace/saved-and-history",
    shots: [
        { name: "saved", url: URLS.workspace, prepare: async ({ page, t }) => page.getByRole("tab", { name: t("home.workspace.tabs.saved") }).click() },
        { name: "history", prepare: async ({ page, t }) => page.getByRole("tab", { name: t("home.workspace.tabs.history") }).click() },
    ],
});
