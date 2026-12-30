import { defineGuide } from "../../types.js";
import { click } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/manage/topics",
    shots: [
        { name: "topics", url: "/edit-topics" },
        { name: "add-topic", prepare: click("edit_topics.create_topic") },
    ],
});
