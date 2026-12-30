import { defineGuide } from "../../types.js";
import { URLS, click } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/manage/add-many",
    shots: [
        { name: "add-many", url: URLS.manage("groups"), prepare: click("bulk_add.open") },
    ],
});
