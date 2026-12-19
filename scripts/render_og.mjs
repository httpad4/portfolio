/**
 * Render public/og-image.png from scripts/og-card.html with local Chrome.
 * No npm dependency: this only uses Node's built-in child_process.
 *
 *   npm run og
 *
 * Set CHROME_PATH if Chrome is installed somewhere unusual. Production builds
 * consume the checked-in PNG; Chrome is only needed to regenerate it.
 */

import { spawnSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const card = join(root, "scripts", "og-card.html");
const output = join(root, "public", "og-image.png");

const candidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  join(homedir(), "AppData/Local/Google/Chrome/Application/chrome.exe"),
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const chrome = candidates.find((path) => existsSync(path));
if (!chrome) {
  console.error(
    "[og] Chrome not found. Install Chrome or set CHROME_PATH to its executable.",
  );
  process.exit(1);
}

const args = [
  "--headless=new",
  "--disable-gpu",
  "--disable-dev-shm-usage",
  "--hide-scrollbars",
  "--no-sandbox",
  "--force-device-scale-factor=1",
  "--window-size=1200,630",
  "--virtual-time-budget=5000",
  `--screenshot=${output}`,
  pathToFileURL(card).href,
];

const result = spawnSync(chrome, args, { stdio: "inherit" });
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);

console.log(`[og] wrote ${output} (${statSync(output).size} bytes)`);
