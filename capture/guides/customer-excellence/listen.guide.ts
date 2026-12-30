import { defineGuide } from "../../types.js";
import { URLS, closeHints } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/customer-excellence/listen",
    shots: [
        { name: "listen", url: URLS.customerExcellence("listen"), prepare: closeHints },
    ],
});
