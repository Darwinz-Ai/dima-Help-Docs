import { defineGuide } from "../types.js";
import { URLS, closeHints } from "./shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/index",
    shots: [
        { name: "home-menu", url: URLS.home, prepare: closeHints, highlight: ({ page }) => page.locator("nav, [data-sidebar=menu]").first() },
        { name: "module-menu", url: URLS.socialListening("overview"), prepare: closeHints },
    ],
});
