// Prerender the showcase page into dist/index.html after `vite build`.
//
// The site is a client-rendered Vite app, so without this step the HTML that
// search engines, link previews and AI crawlers download has an empty
// <div id="root">. This script renders <App /> once at build time with
// react-dom/server and writes the result into that div. In the browser,
// src/main.tsx still mounts the app normally and replaces the static markup.
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

process.env.NODE_ENV ||= "production";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const htmlPath = path.join(root, "dist", "index.html");
const ssrDir = path.join(root, "dist-ssr");
const entry = pathToFileURL(path.join(ssrDir, "entry-server.js")).href;

const { render } = await import(entry);
const appHtml = render();

// React 19 puts hoisted <link rel="preload"> tags at the start of the output.
// They belong in <head>, not inside the app container.
const leading = appHtml.match(/^(?:<link\b[^>]*>)+/);
const headLinks = leading ? leading[0] : "";
const body = appHtml.slice(headLinks.length);

const template = await readFile(htmlPath, "utf8");
const placeholder = '<div id="root"></div>';
if (!template.includes(placeholder)) {
  throw new Error(`prerender: ${placeholder} not found in dist/index.html`);
}

const html = template
  .replace("</head>", `${headLinks}</head>`)
  .replace(placeholder, `<div id="root">${body}</div>`);

await writeFile(htmlPath, html);
await rm(ssrDir, { recursive: true, force: true });

console.log(
  `prerender: wrote ${(body.length / 1024).toFixed(1)} kB of HTML into dist/index.html`
);
