import { defineGuide } from "../../types.js";
import { URLS } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/social-listening/overview",
    shots: [
        { name: "overview", url: URLS.socialListening("overview") },
        { name: "story", prepare: async ({ page }) => page.locator("main button, button").filter({ hasText: /\d/ }).and(page.locator("[aria-label]")).nth(1).click() },
    ],
});
