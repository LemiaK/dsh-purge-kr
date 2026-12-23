import { readDesktopHandoff } from './desktop-handoff.js';
/** Read-only evidence: on-disk layout is not proof of loaded process code. */
import path from "node:path";
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
import { diskFs } from "./extract-asar.js";
import { physicalResources } from "./windows-runtime-paths.mjs";
import { desktopHostEntry, desktopResourcesForHost, hostSurface } from "./instance.js";

// Ask the running host's virtual filesystem about its own CLI. Plain Node
// may see the physical archive but cannot traverse it like Electron.
function managedCliMetadata(runtimeFs, paths, archive) {
  const root = paths.join(archive, "node_modules", "@deepseek-ai", "dsh");
  const manifest = paths.join(root, "package.json");
  const stat = runtimeFs.statSync(manifest);
  if (!stat.isFile() || stat.size > 65536) throw Error("Invalid DSH package manifest");
  const meta = JSON.parse(runtimeFs.readFileSync(manifest, "utf8"));
  const bin = typeof meta.bin === "string" ? meta.bin : meta.bin?.dsh;
  if (meta.name !== "@deepseek-ai/dsh" || typeof meta.version !== "string" || !meta.version.trim() ||
      !["lib/bin.js", "./lib/bin.js"].includes(bin)) throw Error("DSH package identity or CLI entry mismatch");
  if (!runtimeFs.statSync(paths.join(root, "lib", "bin.js")).isFile()) throw Error("Invalid DSH CLI entry");
  return { name: meta.name, version: meta.version, entry: "lib/bin.js" };
}

export function hostLayoutEvidence(host, options = {}) {
  const reader = options.reader || diskFs();
  const argv = options.argv || process.argv;
  const execArgv = options.execArgv || process.execArgv;
  const resources = desktopResourcesForHost(host);
  const disk = { surface: hostSurface(host), archive_exists: null, unpacked_exists: null };
  const errors = [];
  const probe = (file, kind) => {
    try { return reader.statSync(file)[kind](); }
    catch (error) {
      if (error.code === "ENOENT") return false;
      errors.push({ code: error.code || "UNKNOWN", message: error.message });
      return null;
    }
  };
  // Tauri v0.31 runs the DSH CLI inside a platform archive. Only the process
  // script is evidence here. This diagnostic never supplies a write target.
  const platform = options.platform || process.platform;
  const paths = platform === "win32" ? path.win32 : path.posix;
  const script = argv[1];
  if (typeof script === "string" && paths.isAbsolute(script)) {
    const normalized = paths.normalize(script).replaceAll("\\", "/");
    const managed = /^(.*\/dsh-tauri\/dependencies\/dsh\/deepseek-harness-pkg-(windows(?:-arm64)?|macos-(?:arm64|x64))\.asar)\/node_modules\/@deepseek-ai\/dsh\/lib\/bin\.js$/i.exec(normalized);
    if (managed && (platform === "win32" && managed[2].startsWith("windows") ||
                    platform === "darwin" && managed[2].startsWith("macos"))) {
      const archive = paths.normalize(managed[1]);
      const exists = probe(archive, "isFile");
      const key = value => platform === "win32" ? paths.normalize(value).toLowerCase() : paths.normalize(value);
      const matches = host ? key(paths.join(archive, "node_modules", "@deepseek-ai")) === key(host) : null;
      let cli;
      if (exists && matches !== false) {
        try { cli = managedCliMetadata(options.runtimeFs || fs, paths, archive); }
        catch (error) { errors.push({ code: error.code || "INVALID_CLI_METADATA", message: error.message }); }
      }
      const state = errors.length ? (exists ? "cli_unverified" : "unreadable") : !exists ? "archive_missing" :
        matches === false ? "different_instance" : "managed_archive_entry";
      const details = state === "cli_unverified" ? "현재 런타임에서 아카이브의 DSH CLI를 확인하지 못했습니다. 진단 오류를 확인해 주세요." : errors.length ? "아카이브를 읽지 못했습니다." : !exists ? "진입점에 해당하는 아카이브 파일을 찾지 못했습니다." :
        matches === false ? "선택한 호스트가 현재 프로세스 진입점과 다릅니다." : `관리 아카이브의 DSH ${cli.version} 및 CLI 진입점을 확인했습니다.`;
      return {
        family: "tauri", state, ...(cli ? { cli } : {}),
        disk: { surface: "desktop", archive_path: archive, archive_exists: exists, unpacked_exists: null },
        handoff: { phase: "not_applicable" },
        process: { pid: options.pid ?? process.pid, entry_layout: "managed_archive", source: "script", matches_target: matches },
        note: "Tauri Desktop: " + details + " 이 진단은 현재 진입점만 읽고 패키지를 교체하지 않습니다.",
        ...(errors.length ? { errors } : {}),
      };
    }
  }
  if (resources) {
    disk.archive_exists = probe(path.join(resources, "app.asar"), "isFile");
    disk.unpacked_exists = probe(path.join(resources, "app"), "isDirectory");
  }
  // The bundled package manager can survive even if the Windows CLI launchers
  // disappear. Report these separately from archive and process-entry evidence.
  const runtimeNotes = [];
  if (resources && platform === "win32") {
    disk.runtime_cli_dirs = {};
    if (reader.lstatSync) {
      try {
        disk.runtime_link = Boolean(reader.lstatSync(path.join(resources,"app/runtime"), {throwIfNoEntry:false})?.isSymbolicLink());
        if (disk.runtime_link) runtimeNotes.push("이전 app/runtime 정션이 감지되었습니다. 새 버전의 runtime이 비워지지 않도록 먼저 다시 적용해 정션이 제거되었는지 확인한 뒤 Windows 데스크톱을 업그레이드해 주세요.");
      } catch (error) {
        disk.runtime_link = null;
        runtimeNotes.push("app/runtime 정션을 확인할 수 없습니다: " + error.message);
      }
    }
    for (const relative of ["runtime/bin", "runtime/cli/bin"]) {
      try {
        const status = reader.statSync(path.join(resources, relative)).isDirectory() ? "present" : "not_directory";
        disk.runtime_cli_dirs[relative] = status;
        if (status !== "present") runtimeNotes.push(relative + " 경로가 디렉터리가 아닙니다.");
      } catch (error) {
        const missing = error.code === "ENOENT" || error.code === "ENOTDIR";
        disk.runtime_cli_dirs[relative] = missing ? "missing" : "unreadable";
        runtimeNotes.push(relative + (missing ? " 경로를 찾을 수 없습니다." : " 경로를 읽을 수 없습니다 (" + (error.code || "UNKNOWN") + ")."));
      }
    }
  }
  // Never scan all argv strings: prompts or unrelated file arguments are not
  // process entry evidence. Do not return env, tokens or the full command line.
  const flags = [...execArgv, ...argv];
  let entry = "", source = "unknown";
  for (let i = 0; i < flags.length; i++) {
    if (flags[i]?.startsWith("--app-path=")) {
      entry = flags[i].slice(11); source = "app-path"; break;
    }
    if (flags[i] === "--app-path" && flags[i + 1]) {
      entry = flags[i + 1]; source = "app-path"; break;
    }
  }
  if (!entry && argv[1] && !argv[1].startsWith("-")) {
    entry = argv[1]; source = "script";
  }
  if (!entry && argv[1]?.startsWith("-")) {
    try {
      entry = desktopHostEntry(argv, options.runtimeFs || options.reader || fs);
      if (entry) source = "script";
    } catch (error) { errors.push({code:error.code || "UNKNOWN", message:error.message}); }
  }
  if (!entry) {
    // app.getAppPath is actual Electron entry evidence. resources/app existing
    // on disk alone cannot prove where this process was launched from.
    let appPath = options.appPath;
    if (appPath === undefined && process.versions.electron && process.type === "browser") {
      try { appPath = require("electron").app?.getAppPath(); } catch { /* retain unknown */ }
    }
    if (typeof appPath === "string" && path.isAbsolute(appPath)) {
      entry = appPath; source = "electron-app-path";
    }
  }
  const normalized = String(entry).replace(/\\/g, "/");
  const match = /^(.*\/resources)\/(app\.asar|app\.asar\.unpacked|app)(?:\/|$)/i.exec(normalized);
  let layout = "unknown", matches_target = null;
  if (match) {
    layout = match[2].toLowerCase() === "app.asar" ? "archive" : "unpacked";
    const normalize = value => {
      const v = path.normalize(value).replace(/\\/g, "/");
      return (options.platform || process.platform) === "win32" ? v.toLowerCase() : v;
    };
    // A known process entry does not identify an unknown selected target.
    // Keep this indeterminate rather than asserting a different installation.
    matches_target = resources ? normalize(match[1]) === normalize(resources) : null;
    if (platform === "win32" && matches_target === false && reader.realpathSync) {
      try {
        matches_target = normalize(physicalResources(match[1],reader)) === normalize(physicalResources(resources,reader));
      } catch (error) {
        matches_target = null;
        errors.push({code:error.code || "UNKNOWN",message:error.message});
      }
    }
  } else { source = "unknown"; }
  const state = errors.length ? "unreadable"
    : matches_target === false ? "different_instance"
    : layout === "unknown" ? "unknown_runtime"
    : !resources ? "unknown_target"
    : layout === "archive" ? "archive_entry" : "unpacked_entry";
  const notes = {
    unreadable: "디스크 레이아웃을 읽지 못해 현재 실행 버전을 확인할 수 없습니다.",
    different_instance: "현재 서비스 진입점이 선택한 대상 설치와 다릅니다; 이 프로세스로는 대상이 로드되었다고 증명할 수 없습니다.",
    unknown_target: "현재 서비스 진입점은 확인되었으나 선택한 대상 설치를 아직 찾지 못했습니다; 같은 인스턴스인지 판단할 수 없습니다.",
    unknown_runtime: "현재 프로세스의 데스크톱 진입 경로를 확인할 수 없습니다; 아카이브 존재 여부와 디스크 기록 수로는 무엇이 로드되었는지 증명할 수 없습니다.",
    archive_entry: "현재 서비스가 app.asar 아카이브에서 실행 중입니다; 이 증거만으로는 언팩 디렉터리의 내용이 로드되었다고 볼 수 없습니다.",
    unpacked_entry: "현재 서비스가 언팩 디렉터리에서 실행 중입니다; 진입 경로만으로는 그 뒤에 기록된 내용이 다시 로드되었다고 볼 수 없습니다.",
  };
  return {
    state, disk,
    handoff: resources ? (readDesktopHandoff(path.join(resources, "app.asar"), options.platform) || {phase:"not_scheduled"}) : {phase:"unknown_target"},
    process: { pid: options.pid ?? process.pid, entry_layout: layout, source, matches_target },
    note: [notes[state], ...runtimeNotes].join(" "),
    ...(errors.length ? { errors } : {}),
  };
}
