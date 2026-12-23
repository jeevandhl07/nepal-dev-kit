import { copyFile, readFile } from "node:fs/promises";
import { build } from "esbuild";

await build({
  entryPoints: ["demo/app.jsx"],
  outdir: "demo/dist",
  bundle: true,
  minify: true,
  jsx: "automatic",
  plugins: [{
    name: "example-source",
    setup(build) {
      build.onResolve({ filter: /CalendarExample\.jsx\?source$/ }, () => ({
        path: "CalendarExample.jsx",
        namespace: "example-source",
      }));
      build.onLoad({ filter: /.*/, namespace: "example-source" }, async () => ({
        contents: await readFile(new URL("./CalendarExample.jsx", import.meta.url), "utf8"),
        loader: "text",
      }));
    },
  }],
});
await copyFile("demo/index.html", "demo/dist/index.html");
