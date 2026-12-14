import type { Locator, Page } from "playwright";

export type Locale = "en" | "ar";

export interface ShotContext {
    page: Page;
    locale: Locale;
    /** The app's own label for an i18n key, e.g. t("locations.filters.title"). Throws if the key is gone. */
    t: (key: string) => string;
    /** The card whose title is this text (the app's CardFrame / SimpleCard). */
    card: (title: string) => Locator;
    /** Opens an app path in the current locale, e.g. go("/locations?tab=monitor"). */
    go: (pathWithQuery: string) => Promise<void>;
}

export interface Shot {
    /** File name without extension: lowercase kebab-case, e.g. "monitor-filters". */
    name: string;
    /** App path to open first (no locale prefix). Left out, the shot continues from the page the last shot left. */
    url?: string;
    /** Clicks, typing or scrolling to do before the picture. */
    prepare?: (ctx: ShotContext) => Promise<void>;
    /** Capture just this element. Left out, the whole viewport is captured. */
    target?: (ctx: ShotContext) => Locator;
    /** Draw a box around this element, to show what the step is about. */
    highlight?: (ctx: ShotContext) => Locator;
    /** Hide these (e.g. "x minutes ago" timestamps) so they don't count as changes. */
    mask?: (ctx: ShotContext) => Locator[];
}

export interface GuideSpec {
    /** The doc's path under docs/<locale>/, without .md, e.g. "audience-intelligence/web/locations/monitoring". */
    doc: string;
    /** Sign in with another account for this guide, e.g. "geo" uses GUIDES_EMAIL_GEO / GUIDES_PASSWORD_GEO. Left out, the demo account. */
    account?: string;
    shots: Shot[];
}

export const defineGuide = (spec: GuideSpec) => spec;
