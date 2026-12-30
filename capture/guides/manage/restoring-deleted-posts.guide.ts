import { defineGuide } from "../../types.js";
import { URLS } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/manage/restoring-deleted-posts",
    shots: [
        { name: "deleted-posts", url: URLS.manage("deleted-posts") },
    ],
});
