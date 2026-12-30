import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import { globSync } from "glob";
import { chromium, type Browser, type BrowserContext, type Page } from "playwright";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";

import { MEDIA_PUBLIC_BASE_URL, MEDIA_STAGING_DIR, SUPPORTED_LOCALES } from "../utils/constants.js";
import type { GuideSpec, Locale, Shot, ShotContext } from "./types.js";

/*
 * Takes the screenshots for the guides in capture/guides/ from the running app, in every locale.
 *
 *   npm run capture                        # every guide, en + ar
 *   npm run capture -- --only=locations    # guides whose spec path contains "locations"
 *   npm run capture -- --locale=ar         # one locale
 *   npm run capture -- --headed            # watch the browser
 *
 * Every shot is saved to _captures/<locale>/<doc>/<name>.png so you can look at all of them.
 * Each one is then compared with the newest version already in the bucket:
 *   - same (within a few pixels): nothing to upload, the doc keeps its link
 *   - changed: saved to _gcs-upload/ as <name>-v<next>.png, because the bucket never replaces a file
 *   - new: saved to _gcs-upload/ as <name>.png
 * _captures/report.md (report-<only>.md with --only) lists every shot, its status and the link the doc should use.
 * A shot that can't be taken (a button or card isn't there any more) is a failure: that guide is out of date.
 */

const ROOT = process.cwd();
const CAPTURES_DIR = path.join(ROOT, "_captures");
const STAGING_DIR = path.join(ROOT, MEDIA_STAGING_DIR);
const VIEWPORT = { width: 1440, height: 900 };
const CHANGED_PIXEL_RATIO = 0.002; // above 0.2% of pixels different counts as a real change

if (fs.existsSync(path.join(ROOT, ".env"))) process.loadEnvFile(path.join(ROOT, ".env"));

const env = (name: string, fallback?: string) => {
    const value = process.env[name] ?? fallback;
    if (!value) {
        console.error(`Missing ${name}. Copy .env.example to .env and fill it in.`);
        process.exit(1);
    }
    return value;
};

const BASE_URL = env("GUIDES_BASE_URL").replace(/\/$/, "");
const APP_DIR = path.resolve(ROOT, env("GUIDES_APP_DIR", "../dima/dima"));
const COMPANY_ID = process.env.GUIDES_COMPANY_ID;

type Options = { only: string[]; locale: Locale | null; headed: boolean };
type Status = "same" | "changed" | "new" | "failed";
type Result = { locale: Locale; doc: string; shot: string; status: Status; url?: string; error?: string };

function parseArgs(argv: string[]): Options {
    const options: Options = { only: [], locale: null, headed: false };
    for (const arg of argv) {
        const [key, value] = arg.split("=");
        if (key === "--only" && value) options.only.push(value);
        else if (key === "--locale" && value && SUPPORTED_LOCALES.includes(value)) options.locale = value as Locale;
        else if (key === "--headed") options.headed = true;
        else {
            console.error(`Unknown option: ${arg}`);
            process.exit(1);
        }
    }
    return options;
}

////////////////////////// Labels from the app //////////////////////////

const messagesCache = new Map<Locale, Record<string, unknown>>();

function translator(locale: Locale) {
    if (!messagesCache.has(locale)) {
        const file = path.join(APP_DIR, "messages", `${locale}.json`);
        if (!fs.existsSync(file)) {
            console.error(`Can't find the app's labels at ${file}. Set GUIDES_APP_DIR to the app repo.`);
            process.exit(1);
        }
        messagesCache.set(locale, JSON.parse(fs.readFileSync(file, "utf-8")));
    }
    const messages = messagesCache.get(locale)!;

    return (key: string) => {
        const value = key.split(".").reduce<unknown>((node, part) => (node as Record<string, unknown> | undefined)?.[part], messages);
        if (typeof value !== "string") throw new Error(`No "${key}" label in the app's ${locale}.json`);
        return value;
    };
}

////////////////////////// Accounts //////////////////////////

// The demo account is GUIDES_EMAIL / GUIDES_PASSWORD / GUIDES_COMPANY_ID. A spec with `account: "geo"`
// signs in with GUIDES_EMAIL_GEO / GUIDES_PASSWORD_GEO / GUIDES_COMPANY_ID_GEO instead, for a module the
// demo account has no data in. Each account keeps its own saved session in .auth/.
type Account = { name: string; authFile: string; emailVar: string; passwordVar: string; companyId: string | undefined };

function accountFor(name?: string): Account {
    const suffix = name ? `_${name.toUpperCase().replace(/[^A-Z0-9]/g, "_")}` : "";
    return {
        name: name ?? "demo",
        authFile: path.join(ROOT, ".auth", name ? `state-${name}.json` : "state.json"),
        emailVar: `GUIDES_EMAIL${suffix}`,
        passwordVar: `GUIDES_PASSWORD${suffix}`,
        companyId: name ? process.env[`GUIDES_COMPANY_ID${suffix}`] || undefined : COMPANY_ID,
    };
}

////////////////////////// Browser //////////////////////////

// The app reads its query string base64-encoded as ?h_<base64> (utils/search-params.ts); a plain one is ignored
function appUrl(locale: Locale, pathWithQuery: string, account: Account) {
    const [pathname = "/", query = ""] = pathWithQuery.split("?");
    const params = new URLSearchParams(query);
    if (account.companyId && !params.has("id")) params.set("id", account.companyId);
    const search = params.toString();
    const encoded = search ? `?h_${encodeURIComponent(Buffer.from(search).toString("base64"))}` : "";
    return `${BASE_URL}/${locale}${pathname}${encoded}`;
}

const readAppFile = (...parts: string[]) => {
    const file = path.join(APP_DIR, ...parts);
    return fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "";
};

// Popups that open over any page until this browser has seen them: the "What's new" videos and the
// chatbot product tour. Their ids and keys are read from the app, so new ones are covered too.
function seenStorage(): Record<string, string> {
    const videoIds = [...readAppFile("features", "(shared)", "whats-new", "videos.ts").matchAll(/^\s*id:\s*"([^"]+)"/gm)].map((m) => m[1]!);
    const tourKeys = [...readAppFile("features", "(shared)", "product-tour", "constants.ts").matchAll(/_STORAGE_KEY\s*=\s*"([^"]+)"/g)].map((m) => m[1]!);
    return {
        "whats-new:seen-videos": JSON.stringify(videoIds),
        ...Object.fromEntries(tourKeys.map((key) => [key, "1"])),
    };
}

async function signIn(browser: Browser, account: Account) {
    const context = await browser.newContext({ viewport: VIEWPORT });
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/en/login`);
    await page.locator(`input[name="username"]`).fill(env(account.emailVar));
    await page.locator(`input[name="password"]`).fill(env(account.passwordVar));
    await page.locator("button[type=submit]").click();
    await page.waitForURL((url) => !url.pathname.includes("/login"), { timeout: 30_000 }).catch(() => {
        console.error(`Sign-in didn't go through. Check ${account.emailVar} and ${account.passwordVar} in .env.`);
        process.exit(1);
    });
    fs.mkdirSync(path.dirname(account.authFile), { recursive: true });
    await context.storageState({ path: account.authFile });
    await context.close();
}

async function newContext(browser: Browser, locale: Locale, account: Account): Promise<BrowserContext> {
    const context = await browser.newContext({
        viewport: VIEWPORT,
        deviceScaleFactor: 2,
        locale,
        timezoneId: "Asia/Riyadh",
        colorScheme: "light",
        storageState: account.authFile,
    });
    await context.addInitScript((entries) => {
        for (const [key, value] of Object.entries(entries)) window.localStorage.setItem(key, value);
    }, seenStorage());
    // Hide what shouldn't be in a guide: the caret, scrollbars, chat widgets, the Next.js dev badge
    await context.addInitScript(() => {
        const style = document.createElement("style");
        style.textContent = `
            * { caret-color: transparent !important; scrollbar-width: none !important; }
            *::-webkit-scrollbar { display: none !important; }
            [id^="intercom"], .intercom-lightweight-app, nextjs-portal { display: none !important; }
            .fixed:has([data-tour="chatbot-trigger"]) { visibility: hidden !important; }
        `;
        document.addEventListener("DOMContentLoaded", () => document.head.appendChild(style));
    });
    return context;
}

async function sessionExpired(browser: Browser, account: Account) {
    if (!fs.existsSync(account.authFile)) return true;
    const context = await newContext(browser, "en", account);
    const page = await context.newPage();
    // Only the redirect matters, so don't wait for the whole page
    await page.goto(appUrl("en", "/", account), { waitUntil: "commit", timeout: 60_000 });
    await page.waitForURL(/./, { waitUntil: "domcontentloaded", timeout: 60_000 }).catch(() => {});
    const expired = page.url().includes("/login");
    await context.close();
    return expired;
}

/** Waits until the page has loaded its data and the skeletons are gone. */
async function settle(page: Page) {
    await page.waitForLoadState("networkidle", { timeout: 20_000 }).catch(() => {});
    await page
        .waitForFunction(() => document.querySelectorAll(".animate-pulse").length === 0, null, { timeout: 30_000 })
        .catch(() => console.warn("    still loading after 30s, taking the picture anyway"));
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(600);
}

async function drawHighlight(page: Page, box: { x: number; y: number; width: number; height: number }) {
    await page.evaluate((b) => {
        const pad = 4;
        const el = document.createElement("div");
        el.id = "__guide-highlight";
        Object.assign(el.style, {
            position: "fixed",
            left: `${b.x - pad}px`,
            top: `${b.y - pad}px`,
            width: `${b.width + pad * 2}px`,
            height: `${b.height + pad * 2}px`,
            border: "3px solid #ef4444",
            borderRadius: "10px",
            boxShadow: "0 0 0 4px rgba(239, 68, 68, 0.2)",
            pointerEvents: "none",
            zIndex: "2147483647",
        });
        document.body.appendChild(el);
    }, box);
}

async function takeShot(ctx: ShotContext, shot: Shot) {
    const { page } = ctx;
    if (shot.url) await ctx.go(shot.url);
    if (shot.prepare) {
        await shot.prepare(ctx);
        await settle(page);
    }

    const target = shot.target?.(ctx);
    const highlight = shot.highlight?.(ctx);
    const mask = shot.mask?.(ctx) ?? [];

    if (target) await target.scrollIntoViewIfNeeded({ timeout: 10_000 });
    if (highlight) {
        if (!target) await highlight.scrollIntoViewIfNeeded({ timeout: 10_000 });
        const box = await highlight.boundingBox({ timeout: 10_000 });
        if (!box) throw new Error("The element to highlight isn't visible");
        await drawHighlight(page, box);
    }

    const options = { animations: "disabled" as const, caret: "hide" as const, mask, maskColor: "#e5e7eb" };
    const buffer = target ? await target.screenshot({ ...options, timeout: 10_000 }) : await page.screenshot(options);

    await page.evaluate(() => document.getElementById("__guide-highlight")?.remove());
    return buffer;
}

////////////////////////// Comparing with the bucket //////////////////////////

async function fetchImage(url: string) {
    const response = await fetch(url);
    return response.ok ? Buffer.from(await response.arrayBuffer()) : null;
}

/** The newest version of this shot in the bucket: name.png, then name-v2.png, name-v3.png... */
async function latestPublished(locale: Locale, doc: string, name: string) {
    let latest: { version: number; url: string; buffer: Buffer } | null = null;
    for (let version = 1; version < 50; version++) {
        const fileName = version === 1 ? `${name}.png` : `${name}-v${version}.png`;
        const url = `${MEDIA_PUBLIC_BASE_URL}/${locale}/${doc}/${fileName}`;
        const buffer = await fetchImage(url);
        if (!buffer) break;
        latest = { version, url, buffer };
    }
    return latest;
}

function differs(a: Buffer, b: Buffer, diffPath: string) {
    const imgA = PNG.sync.read(a);
    const imgB = PNG.sync.read(b);
    if (imgA.width !== imgB.width || imgA.height !== imgB.height) return true;

    const diff = new PNG({ width: imgA.width, height: imgA.height });
    const changed = pixelmatch(imgA.data, imgB.data, diff.data, imgA.width, imgA.height, { threshold: 0.1 });
    const isChanged = changed / (imgA.width * imgA.height) > CHANGED_PIXEL_RATIO;
    if (isChanged) fs.writeFileSync(diffPath, PNG.sync.write(diff));
    return isChanged;
}

async function store(locale: Locale, doc: string, name: string, buffer: Buffer): Promise<Result> {
    const captureDir = path.join(CAPTURES_DIR, locale, doc);
    fs.mkdirSync(captureDir, { recursive: true });
    fs.writeFileSync(path.join(captureDir, `${name}.png`), buffer);

    const published = await latestPublished(locale, doc, name);
    if (published && !differs(buffer, published.buffer, path.join(captureDir, `${name}.diff.png`))) {
        return { locale, doc, shot: name, status: "same", url: published.url };
    }

    const fileName = published ? `${name}-v${published.version + 1}.png` : `${name}.png`;
    const uploadDir = path.join(STAGING_DIR, locale, doc);
    fs.mkdirSync(uploadDir, { recursive: true });
    fs.writeFileSync(path.join(uploadDir, fileName), buffer);
    return { locale, doc, shot: name, status: published ? "changed" : "new", url: `${MEDIA_PUBLIC_BASE_URL}/${locale}/${doc}/${fileName}` };
}

////////////////////////// Report //////////////////////////

function writeReport(results: Result[], name: string) {
    fs.mkdirSync(CAPTURES_DIR, { recursive: true });
    fs.writeFileSync(path.join(CAPTURES_DIR, `${name}.json`), JSON.stringify(results, null, 2));

    const lines = ["# Capture report", "", `${new Date().toISOString()} against ${BASE_URL}`, ""];
    const docs = [...new Set(results.map((r) => `${r.locale}/${r.doc}`))];
    for (const doc of docs) {
        lines.push(`## ${doc}`, "", "| Shot | Status | Link for the doc |", "| --- | --- | --- |");
        for (const r of results.filter((r) => `${r.locale}/${r.doc}` === doc)) {
            lines.push(`| ${r.shot} | ${r.status} | ${r.url ?? r.error?.split("\n")[0] ?? ""} |`);
        }
        lines.push("");
    }
    fs.writeFileSync(path.join(CAPTURES_DIR, `${name}.md`), lines.join("\n"));
}

////////////////////////// Run //////////////////////////

async function loadSpecs(options: Options) {
    const files = globSync("capture/guides/**/*.guide.ts", { cwd: ROOT, posix: true }).sort();
    const picked = options.only.length ? files.filter((f) => options.only.some((o) => f.includes(o))) : files;
    const specs: GuideSpec[] = [];
    for (const file of picked) {
        const mod = (await import(pathToFileURL(path.join(ROOT, file)).href)) as { default: GuideSpec };
        specs.push(mod.default);
    }
    return specs;
}

async function run() {
    const options = parseArgs(process.argv.slice(2));
    const specs = await loadSpecs(options);
    if (!specs.length) {
        console.log("No guide specs matched.");
        return;
    }

    const browser = await chromium.launch({ headless: !options.headed });
    for (const name of new Set(specs.map((spec) => spec.account))) {
        const account = accountFor(name);
        if (await sessionExpired(browser, account)) {
            console.log(`Signing in (${account.name} account)...`);
            await signIn(browser, account);
        }
    }

    const locales = (options.locale ? [options.locale] : SUPPORTED_LOCALES) as Locale[];
    const results: Result[] = [];

    for (const locale of locales) {
        const t = translator(locale);
        for (const spec of specs) {
            if (!fs.existsSync(path.join(ROOT, "docs", locale, `${spec.doc}.md`))) {
                console.warn(`  warning  docs/${locale}/${spec.doc}.md doesn't exist yet; write it before uploading`);
            }
            console.log(`\n${locale}/${spec.doc}`);

            const account = accountFor(spec.account);
            const context = await newContext(browser, locale, account);
            const page = await context.newPage();
            const ctx: ShotContext = {
                page,
                locale,
                t,
                card: (title) =>
                    page
                        .getByText(title, { exact: true })
                        .first()
                        .locator("xpath=ancestor::*[contains(@class,'rounded-dima') and contains(@class,'border')][1]"),
                go: async (pathWithQuery) => {
                    await page.goto(appUrl(locale, pathWithQuery, account));
                    // The saved session can drop mid-run (another sign-in on the same account): sign in again and retry
                    if (new URL(page.url()).pathname.includes("/login")) {
                        console.warn(`    signed out, signing in again (${account.name} account)`);
                        await signIn(browser, account);
                        const { cookies } = JSON.parse(fs.readFileSync(account.authFile, "utf-8"));
                        await context.clearCookies();
                        await context.addCookies(cookies);
                        await page.goto(appUrl(locale, pathWithQuery, account));
                    }
                    await settle(page);
                    // Anything else that pops up on its own (announcements, tours) gets closed
                    for (let i = 0; i < 5 && (await page.getByRole("dialog").count()); i++) {
                        console.warn("    closing a popup that opened on its own");
                        await page.keyboard.press("Escape");
                        await page.waitForTimeout(400);
                    }
                },
            };

            for (const shot of spec.shots) {
                try {
                    const buffer = await takeShot(ctx, shot);
                    const result = await store(locale, spec.doc, shot.name, buffer);
                    results.push(result);
                    console.log(`  ${result.status.padEnd(7)} ${shot.name}`);
                } catch (error) {
                    const message = error instanceof Error ? error.message : String(error);
                    results.push({ locale, doc: spec.doc, shot: shot.name, status: "failed", error: message });
                    console.error(`  failed  ${shot.name}: ${message.split("\n")[0]}`);
                    const failedDir = path.join(CAPTURES_DIR, locale, spec.doc);
                    fs.mkdirSync(failedDir, { recursive: true });
                    await page.screenshot({ path: path.join(failedDir, `${shot.name}.failed.png`) }).catch(() => {});
                }
            }
            await context.close();
        }
    }

    await browser.close();
    // One report per --only, so runs for different modules can go side by side
    const reportName = options.only.length ? `report-${options.only.join("-").replace(/[^a-z0-9-]+/gi, "-")}` : "report";
    writeReport(results, reportName);

    const count = (status: Status) => results.filter((r) => r.status === status).length;
    console.log(`\n${results.length} shot(s): ${count("same")} same, ${count("changed")} changed, ${count("new")} new, ${count("failed")} failed.`);
    console.log(`See _captures/${reportName}.md. Upload new and changed ones with: npm run upload:images`);
    if (count("failed")) process.exit(1);
}

run();
