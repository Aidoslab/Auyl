import { bundle } from "@remotion/bundler"; import { renderStill, selectComposition } from "@remotion/renderer"; import path from "node:path";
const browserExecutable = process.env.CHROME || null, chromiumOptions = { gl: process.env.GL || "swangle" };
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.tsx") });
const inputProps = { post: { dpr: 0.5 } };
const composition = await selectComposition({ serveUrl, id: "Esek", browserExecutable, chromiumOptions, inputProps });
for (const f of process.argv[2].split(",").map(Number)) { const t = Date.now();
  await renderStill({ composition, serveUrl, frame: f, inputProps, output: `out/s${String(f).padStart(3, "0")}.jpg`, imageFormat: "jpeg", scale: 0.5, browserExecutable, chromiumOptions, timeoutInMilliseconds: 240000, onBrowserLog: (l) => { if (l.type === "error") console.log(l.text.slice(0, 600)); } });
  console.log(f, (Date.now() - t) / 1000); }
