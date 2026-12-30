import { defineGuide } from "../../types.js";
import { URLS } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/home/switching-brands",
    shots: [
        { name: "brand-picker", url: URLS.home, prepare: async ({ page }) => page.getByRole("combobox").last().click() },
    ],
});
