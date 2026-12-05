// Prerenders the page to static HTML and bundles the interactive script into dist/.
import * as esbuild from "esbuild";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

const out = "dist";
await rm(out, { recursive: true, force: true });
await rm(".build", { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp("public", out, { recursive: true });

const common = {
  bundle: true,
  jsx: "automatic",
  minify: true,
  legalComments: "none",
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "warning",
};

await esbuild.build({ ...common, entryPoints: ["src/app/client.tsx"], outfile: `${out}/app.js`, format: "iife", target: "es2020" });
await esbuild.build({ ...common, entryPoints: ["src/app/globals.css"], outfile: `${out}/styles.css`, bundle: false });
await esbuild.build({
  ...common, entryPoints: ["src/app/layout.tsx"], outfile: ".build/server.cjs", platform: "node", format: "cjs",
});

const { render } = (await import(pathToFileURL(path.resolve(".build/server.cjs")))).default;
await writeFile(`${out}/index.html`, render());
await rm(".build", { recursive: true, force: true });
console.log("Built to dist/");
