import { defineGuide } from "../../types.js";
import { URLS, click } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/workspace/tasks",
    shots: [
        { name: "my-tasks", url: URLS.workspace },
        { name: "team-tasks", prepare: async ({ page, t }) => page.getByRole("button", { name: new RegExp(`^${t("home.workspace.tasks.views.team")}`) }).or(page.getByRole("radio", { name: new RegExp(`^${t("home.workspace.tasks.views.team")}`) })).or(page.getByRole("tab", { name: new RegExp(`^${t("home.workspace.tasks.views.team")}`) })).first().click() },
        { name: "assign", url: URLS.socialListening("listen"), prepare: click("social_listening.act.quick.assign") },
    ],
});
