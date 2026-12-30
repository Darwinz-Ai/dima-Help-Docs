import { defineGuide } from "../../types.js";
import { URLS, click } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/manage/user",
    shots: [
        { name: "users", url: URLS.manage("users") },
        { name: "add-user", prepare: click("manage_users.add_user", 2_000) },
    ],
});
