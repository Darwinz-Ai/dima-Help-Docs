import { defineGuide } from "../../types.js";
import { AI_URL, dateButton, datePicker, openWithDates } from "./shared.js";

export default defineGuide({
    doc: "audience-intelligence/web/common/date-filter",
    shots: [
        { name: "date-filter-button", url: AI_URL, prepare: (ctx) => openWithDates(ctx, "monitor"), highlight: dateButton },
        {
            name: "date-filter-menu",
            prepare: async (ctx) => {
                await dateButton(ctx).click();
                await datePicker(ctx).waitFor();
                // The calendar opens on this month; go back one to show the chosen period
                await datePicker(ctx).locator('button[name="previous-month"]').click();
            },
            target: datePicker,
        },
        {
            name: "date-filter-quick-ranges",
            prepare: async (ctx) => {
                await datePicker(ctx).getByRole("combobox").first().click();
                await ctx.page.getByRole("listbox").waitFor();
            },
            highlight: ({ page }) => page.getByRole("listbox"),
        },
        {
            name: "date-filter-week-of-year",
            prepare: async ({ page, t }) => {
                await page.getByRole("option", { name: t("dates.weekOfYear"), exact: true }).click();
                await page.getByRole("listbox").waitFor({ state: "detached" });
            },
            target: datePicker,
        },
    ],
});
