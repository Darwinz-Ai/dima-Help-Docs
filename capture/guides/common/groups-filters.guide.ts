import { defineGuide } from "../../types.js";
import { GROUPS_URL, openWithDates, topDialog } from "./shared.js";

// Groups' Platform & Post Type tab, on the groups account
export default defineGuide({
    doc: "audience-intelligence/web/common/filters",
    account: "groups",
    shots: [
        {
            name: "filters-groups-platform",
            url: GROUPS_URL,
            prepare: async (ctx) => {
                await openWithDates(ctx, "monitor");
                await ctx.page.getByRole("button", { name: ctx.t("audience_intelligence_shared.filters.filter_button") }).first().click();
                await topDialog(ctx).waitFor();
                await topDialog(ctx).getByText(ctx.t("audience_intelligence_shared.filters.Platform &"), { exact: true }).first().click();
            },
            target: topDialog,
        },
    ],
});
