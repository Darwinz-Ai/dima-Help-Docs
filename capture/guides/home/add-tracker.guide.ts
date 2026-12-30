import { defineGuide } from "../../types.js";
import { URLS, inventBrands, openCreate } from "../shared.js";

// The steps after this one need a real research run, so their pictures are kept from the last one.
export default defineGuide({
    doc: "audience-intelligence/web/home/add-tracker",
    shots: [
        { name: "create-menu", url: URLS.home, prepare: openCreate() },
        {
            name: "define-brand",
            url: URLS.home,
            prepare: async (ctx) => {
                await openCreate("create_menu.tracker.title")(ctx);
                await ctx.page.getByRole("dialog").getByRole("textbox").first().fill("Wadi Home");
                await ctx.page.getByRole("dialog").getByText(ctx.t("tracker_setup.define.kinds.brand"), { exact: true }).first().click();
                await inventBrands(ctx);
            },
        },
    ],
});
