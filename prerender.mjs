import { build } from "vite";
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

// Render the same components for readers without JavaScript.
const dir = "node_modules/.portfolio-ssr";
await build({
  build: {
    ssr: "src/static.jsx",
    outDir: dir,
    copyPublicDir: false,
    emptyOutDir: false,
  },
});
const { markup } = await import(pathToFileURL(dir + "/static.js"));
const html = await readFile("dist/index.html", "utf8");
await writeFile(
  "dist/index.html",
  html.replace(
    '<div id="root"></div>',
    () => '<div id="root">' + markup + "</div>",
  ),
);
