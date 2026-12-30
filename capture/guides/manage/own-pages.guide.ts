import { defineGuide } from "../../types.js";
import { URLS, click } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/manage/own-pages",
    shots: [
        { name: "your-pages", url: URLS.manage("own-page") },
        { name: "add-page", prepare: click("manage_own_pages.create_own_page") },
    ],
});
