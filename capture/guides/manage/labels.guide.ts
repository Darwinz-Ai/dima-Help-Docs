import { defineGuide } from "../../types.js";
import { URLS, click } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/manage/labels",
    shots: [
        { name: "labels", url: URLS.manage("labels") },
        { name: "add-label", prepare: click("manage_labels.create_label") },
    ],
});
