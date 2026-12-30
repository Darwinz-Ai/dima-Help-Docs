import { defineGuide } from "../../types.js";
import { URLS, click } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/manage/locations",
    shots: [
        { name: "locations", url: URLS.manage("google-place") },
        { name: "add-location", prepare: click("manage_google_places.create_google_place") },
    ],
});
