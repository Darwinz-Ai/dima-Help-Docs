import { defineGuide } from "../../types.js";
import { URLS, click } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/manage/groups",
    shots: [
        { name: "groups", url: URLS.manage("groups") },
        { name: "add-group", prepare: click("manage_groups.create_group") },
    ],
});
