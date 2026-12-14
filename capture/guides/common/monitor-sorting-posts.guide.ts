import { defineGuide, type ShotContext } from "../../types.js";
import { AI_URL, actionBar, openMenu, openWithDates } from "./shared.js";

const sortButton = (ctx: ShotContext) => actionBar(ctx).getByRole("button", { name: ctx.t("socialmedia.filters.sort"), exact: true });

export default defineGuide({
    doc: "audience-intelligence/web/common/monitor/sorting-posts",
    shots: [
        { name: "sorting-button", url: AI_URL, prepare: (ctx) => openWithDates(ctx, "monitor"), highlight: sortButton },
        {
            name: "sorting-menu",
            // Likes added as a second sort to show the order, but never applied
            prepare: async (ctx) => {
                await sortButton(ctx).click();
                await openMenu(ctx).waitFor();
                await openMenu(ctx).getByText(ctx.t("audience_intelligence_shared.sort.monitor_likes"), { exact: true }).click();
            },
            target: openMenu,
        },
    ],
});
