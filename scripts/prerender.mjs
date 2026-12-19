import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

/**
 * Static prerender for this single-page portfolio.
 *
 * Vite already ships react-dom/server, so this adds no dependency. We load the
 * real App through Vite's SSR pipeline (so JSX, CSS imports and import.meta.env
 * behave exactly like the browser build), render it to HTML, and inject that
 * markup into the empty <div id="root"> left by `vite build`.
 *
 * The client then hydrates that markup instead of throwing it away, so crawlers
 * and users with JS disabled still get the full page content immediately.
 */
const root = process.cwd();
const target = resolve(root, "dist/index.html");
const marker = '<div id="root"></div>';

const vite = await createServer({
  root,
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "warn",
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
  const markup = renderToString(createElement(App));

  if (!markup) throw new Error("Prerender produced empty markup.");

  const template = await readFile(target, "utf8");
  if (!template.includes(marker)) {
    throw new Error(`Expected ${marker} in ${target}`);
  }

  await writeFile(
    target,
    template.replace(marker, `<div id="root">${markup}</div>`),
  );
  console.log(`[prerender] wrote ${markup.length} chars into dist/index.html`);
} finally {
  await vite.close();
}
