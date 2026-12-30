import { defineGuide } from "../../types.js";
import { URLS, click } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/workspace/overview",
    shots: [
        { name: "workspace", url: URLS.workspace },
        { name: "workspace-over-a-screen", url: URLS.socialListening("listen"), prepare: click("workspace.title", 2_000) },
        { name: "workspace-in-a-module", url: URLS.socialListening("act") },
    ],
});
