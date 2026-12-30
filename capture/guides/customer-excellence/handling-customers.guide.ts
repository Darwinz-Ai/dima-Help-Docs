import { defineGuide } from "../../types.js";
import { URLS, click, selectCustomers } from "../shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/customer-excellence/handling-customers",
    shots: [
        { name: "who-handles-it", url: URLS.customerExcellence("listen"), prepare: click("customer_excellence.listen.act.quick.who", 700) },
        { name: "several-customers", url: URLS.customerExcellence("listen"), prepare: selectCustomers },
    ],
});
