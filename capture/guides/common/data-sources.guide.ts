import { defineGuide } from "../../types.js";
import { URLS, openCreate } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/common/data-sources",
    shots: [
        { name: "data-sources", url: URLS.home, prepare: openCreate("create_menu.data_source.title") },
    ],
});
