import { build, transform } from "esbuild";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const community = process.argv.includes("--community");
const checkOnly = process.argv.includes("--check");
const projectRoot = path.resolve(root, "../..");
const pkg = JSON.parse(
  await fs.readFile(
    path.join(community ? projectRoot : root, "package.json"),
    "utf8",
  ),
);

const EXTRA_LOCALE_CODES = ["de", "es", "fr", "ja", "ko", "pt", "ru", "zh"];
const localesDir = path.join(root, "src/shared/locales");

async function readLocaleJson(code) {
  return JSON.parse(
    await fs.readFile(path.join(localesDir, `${code}.json`), "utf8"),
  );
}

async function computeDiagnosticKoTemplates() {
  const ko = await readLocaleJson("ko");
  const diagnosticKo = {};
  for (const [key, value] of Object.entries(ko)) {
    if (key.startsWith("diagnostic.")) diagnosticKo[key] = value;
  }
  return diagnosticKo;
}

const cssMinifyPlugin = {
  name: "css-minify-text",
  setup(b) {
    b.onLoad({ filter: /\.css$/ }, async (args) => {
      const raw = await fs.readFile(args.path, "utf8");
      const out = await transform(raw, {
        loader: "css",
        minify: true,
        charset: "utf8",
      });
      return {
        contents: `export default ${JSON.stringify(out.code.trim())};`,
        loader: "js",
      };
    });
  },
};

const plugins = [cssMinifyPlugin];

if (community) {
  const diagnosticKo = await computeDiagnosticKoTemplates();
  plugins.push({
    name: "community-lazy-assets",
    setup(b) {
      b.onLoad({ filter: /locales-extra\.js$/ }, () => ({
        contents:
          `export const extraLocales = {};\n` +
          `export const LAZY_LOCALES = true;\n` +
          `export const AMBIGUOUS_KO_VALUES = null;\n` +
          `export const DIAGNOSTIC_KO_TEMPLATES = ${JSON.stringify(diagnosticKo)};\n`,
        loader: "js",
      }));
      b.onResolve({ filter: /\/drill-loader\.js$/ }, () => ({
        path: path.join(root, "src/vendor/drill-loader-lazy.js"),
      }));
    },
  });
}

const result = await build({
  absWorkingDir: root,
  entryPoints: ["src/entry.js"],
  bundle: true,
  write: false,
  platform: "browser",
  format: "cjs",
  target: "es2022",
  external: ["react", "react-dom"],
  treeShaking: true,
  minify: true,
  charset: "utf8",
  legalComments: "none",
  loader: { ".png": "dataurl" },
  plugins,
  define: {
    __PANEL_VERSION__: JSON.stringify(pkg.version),
    __COMMUNITY__: JSON.stringify(community),
  },
});

const output =
  "// Generated from src/ by npm run build. Do not edit.\n" +
  "// Derived UI: YuJunZhiXue/dsh-purge (MIT), see LICENSE.\n" +
  "(()=>{const __PURGE_MODULE_URL__ = typeof document !== 'undefined' ? document.currentScript?.src : undefined;\n" +
  "window.__ModuleLoader__.load({id:" +
  JSON.stringify(pkg.name) +
  ",factory:(require)=>{\n" +
  "var module={exports:{}};var exports=module.exports;\n" +
  result.outputFiles[0].text +
  "\nreturn module.exports;\n}});})();\n";

const artifacts = [
  {
    dest: path.join(community ? projectRoot : root, "client.js"),
    content: output,
    label: "client.js",
  },
];

if (community) {
  const drillResult = await build({
    absWorkingDir: root,
    entryPoints: ["src/vendor/drill.js"],
    bundle: true,
    write: false,
    platform: "browser",
    format: "cjs",
    target: "es2022",
    external: ["react", "react-dom"],
    treeShaking: true,
    minify: true,
    charset: "utf8",
    legalComments: "none",
  });
  const drillOutput =
    "// Generated from src/vendor/drill.js by npm run build:client. Do not edit.\n" +
    drillResult.outputFiles[0].text;
  artifacts.push({
    dest: path.join(projectRoot, "lib/panel-assets/drill-client.js"),
    content: drillOutput,
    label: "lib/panel-assets/drill-client.js",
  });
  for (const code of EXTRA_LOCALE_CODES) {
    const dict = await readLocaleJson(code);
    artifacts.push({
      dest: path.join(projectRoot, `lib/panel-assets/locales/${code}.json`),
      content: JSON.stringify(dict),
      label: `lib/panel-assets/locales/${code}.json`,
    });
  }
}

if (checkOnly) {
  for (const item of artifacts) {
    let existing = null;
    try {
      existing = await fs.readFile(item.dest, "utf8");
    } catch {
      existing = null;
    }
    if (existing !== item.content) {
      throw new Error(
        `${item.label} is stale; run npm run build:client and commit the output.`,
      );
    }
  }
  console.log("PASS: checked-in bundle matches source");
} else {
  for (const item of artifacts) {
    await fs.mkdir(path.dirname(item.dest), { recursive: true });
    await fs.writeFile(item.dest, item.content, "utf8");
  }
  console.log(
    `Built ${pkg.name}@${pkg.version}: ${Buffer.byteLength(output)} bytes` +
      (community
        ? ` (+ lazy drill ${Buffer.byteLength(artifacts[1].content)} bytes, ${EXTRA_LOCALE_CODES.length} lazy locales)`
        : ""),
  );
}
