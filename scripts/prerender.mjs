// Writes the rendered page into dist/index.html so crawlers that do not run
// JavaScript (GPTBot, ClaudeBot and others) still see the full content.
import { readFile, rm, writeFile } from "node:fs/promises";

const { render } = await import("../dist-server/entry-server.js");
const htmlPath = new URL("../dist/index.html", import.meta.url);
const template = await readFile(htmlPath, "utf8");

const placeholder = '<div id="root"></div>';
if (!template.includes(placeholder)) throw new Error(`${placeholder} not found in dist/index.html`);

await writeFile(htmlPath, template.replace(placeholder, `<div id="root">${render()}</div>`));
await rm(new URL("../dist-server", import.meta.url), { recursive: true });
