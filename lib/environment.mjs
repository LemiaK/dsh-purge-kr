import { accessSync, constants, readFileSync, readdirSync, statSync } from "node:fs";
import { createRequire, isBuiltin } from "node:module";
import { delimiter, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";
import { configPathOf } from "./redteam/platform-config.js";

// Generic local prerequisites only. Neither the browser nor a saved platform
// override supplies executable paths, package names, flags or environment.
const dependencies = [
  { id: "git", label: "Git", brew: "git", apt: "git", winget: "Git.Git" },
  { id: "python3", label: "Python 3", brew: "python", apt: "python3", winget: "Python.Python.3.13" },
  { id: "curl", label: "curl", brew: "curl", apt: "curl", winget: "cURL.cURL" },
  { id: "tar", label: "tar", brew: "gnu-tar", apt: "tar" },
  { id: "unzip", label: "unzip", brew: "unzip", apt: "unzip" },
];

const win = process.platform === "win32";
const mac = process.platform === "darwin";
const local = process.env.LOCALAPPDATA;
const aliases = win && local && isAbsolute(local) ? join(local, "Microsoft", "WindowsApps") : "";
const brewPrefixes = mac ? ["/opt/homebrew", "/usr/local"] : ["/home/linuxbrew/.linuxbrew"];

function locate(paths) {
  let error;
  for (const file of paths) {
    try {
      const stat = statSync(file);
      if (!stat.isFile()) { error = "일반 파일이 아닙니다"; continue; }
      accessSync(file, constants.X_OK);
      return { present: true };
    } catch (e) {
      if (e.code !== "ENOENT" && e.code !== "ENOTDIR") error = e.code || "읽을 수 없습니다";
    }
  }
  return { present: false, error };
}

function manager() {
  if (win) {
    const file = aliases && join(aliases, "winget.exe");
    if (file && locate([file]).present) return { id: "winget", label: "WinGet", file };
  }
  if (mac || process.platform === "linux") {
    for (const prefix of brewPrefixes) {
      const file = join(prefix, "bin/brew");
      if (locate([file]).present) return { id: "brew", label: "Homebrew", file };
    }
    if (!mac && locate(["/usr/bin/apt-get"]).present) {
      return { id: "apt", label: "APT", file: "/usr/bin/apt-get",
        blocked: process.getuid?.() !== 0 ? "현재 사용자에게는 시스템 설치 권한이 없습니다. 관리자가 설치해 주세요. 플러그인은 권한 상승을 요청하지 않습니다." : "" };
    }
  }
  return { blocked: "지원되는 패키지 관리자를 찾지 못했습니다. 시스템에서 제공하는 소프트웨어 관리자로 누락된 항목을 설치해 주세요." };
}

function executable(dep, binDirs) {
  const dirs = (process.env.PATH || "").split(delimiter).filter(isAbsolute);
  dirs.push(...binDirs.filter(isAbsolute));
  if (win) {
    if (process.env.SystemRoot) dirs.push(join(process.env.SystemRoot, "System32"));
    if (aliases) {
      dirs.push(join(local, "Programs", "Git", "cmd"), join(local, "Microsoft", "WinGet", "Links"));
      if (dep.id === "python3") {
        const base = join(local, "Programs", "Python");
        try {
          for (const name of readdirSync(base)) if (/^Python3\d+$/i.test(name)) dirs.push(join(base, name));
        } catch (e) {
          if (e.code !== "ENOENT") return { present: false, error: e.code || "읽을 수 없습니다" };
        }
      }
    }
    if (process.env.ProgramFiles) dirs.push(join(process.env.ProgramFiles, "Git", "cmd"));
  } else {
    dirs.push("/usr/bin", "/bin", "/usr/local/bin");
    for (const prefix of brewPrefixes) dirs.push(join(prefix, "bin"), join(prefix, "opt", dep.brew, "bin"));
  }
  const names = win && dep.id === "python3" ? ["python3.exe", "python.exe"] : [dep.id + (win ? ".exe" : "")];
  const files = [];
  for (const dir of new Set(dirs)) {
    // Windows Store aliases alone do not establish that Python is installed.
    if (win && dep.id === "python3" && /[\\/]WindowsApps[\\/]*$/i.test(dir)) continue;
    for (const name of names) files.push(join(dir, name));
  }
  return locate(files);
}

function settings(root) {
  try {
    const file = configPathOf(root);
    const stat = statSync(file);
    if (!stat.isFile()) return {error: "설정이 일반 파일이 아닙니다"};
    const config = JSON.parse(readFileSync(file, "utf8"));
    if (!config || typeof config !== "object" || Array.isArray(config) ||
        (config.binDirs !== undefined && (!Array.isArray(config.binDirs) ||
          config.binDirs.some(dir => typeof dir !== "string")))) throw new SyntaxError();
    return {binDirs: (config.binDirs || []).map(dir => dir.trim()), exists: true};
  } catch (e) {
    if (e instanceof SyntaxError) return {error: "형식이 올바르지 않습니다. 원본 파일은 보존되었습니다"};
    return e.code === "ENOENT" ? {binDirs: [], exists: false} : {error: "읽기에 실패했습니다 · " + e.code};
  }
}

function runtimeChecks(root, config) {
  const rows = [];
  const report = (label, detail, issue = false) => rows.push({label, detail, issue});
  report("Node.js", process.version, Number(process.versions.node.split(".")[0]) < 18);
  const sqlite = isBuiltin("node:sqlite");
  report("SQLite", sqlite ? "내장 모듈을 사용할 수 있습니다" : "호스트에 내장 모듈이 없습니다", !sqlite);
  try {
    createRequire(import.meta.url).resolve("yaml");
    report("YAML", "모듈을 찾았습니다");
  } catch (e) { report("YAML", "플러그인 의존성을 사용할 수 없습니다 · " + e.code, true); }
  report("환경 설정", config.error || (config.exists ? "읽을 수 있습니다" : "아직 저장되지 않아 기본값을 사용합니다"), !!config.error);
  try {
    const dir = fileURLToPath(new URL("../skills/redteam/", import.meta.url));
    const files = readdirSync(dir).filter(name => name.endsWith(".md"));
    const issues = [];
    for (const name of files) {
      const file = join(root, "skills", name);
      try {
        accessSync(file, constants.R_OK);
        if (!statSync(file).isFile()) issues.push("파일이 아닙니다: " + name);
      } catch (e) { issues.push(name + " " + e.code); }
    }
    const summary = "로컬 사본 " + (files.length - issues.length) + " / " + files.length + "개를 읽을 수 있습니다";
    report("번들 스킬", [files.length ? summary : "번들 디렉터리가 비어 있습니다", ...issues].join(" · "), !files.length || !!issues.length);
  } catch (e) { report("번들 스킬", "읽기에 실패했습니다 · " + e.code, true); }
  return rows;
}

function inspect(manager, binDirs) {
  return dependencies.filter(dep => !win || dep.id !== "unzip").map(dep => {
    const {present, error} = executable(dep, binDirs);
    const installable = !present && !error && !manager.blocked && Boolean(dep[manager.id]);
    const detail = present ? "찾았습니다" : error ? "확인할 수 없습니다 · " + error :
      win && !dep.winget ? "시스템 구성 요소가 누락되었습니다. Windows를 확인해 주세요" : "찾지 못했습니다";
    return { id: dep.id, label: dep.label, present, installable, detail };
  });
}

function failure(result) {
  if (result.timedOut) return "설치 시간이 초과되어 결과를 확인하지 못했습니다";
  if (result.oversize) return "설치 출력이 너무 길어 결과를 확인하지 못했습니다";
  const text = result.stderr + "\n" + result.stdout;
  if (/permission denied|access is denied|not writable|requires elevation/i.test(text)) return "권한이 부족합니다";
  if (/lock|another installation/i.test(text)) return "패키지 관리자가 다른 작업 중입니다";
  if (/timed out|network|resolve host|connection failed/i.test(text)) return "네트워크 연결 또는 다운로드에 실패했습니다";
  if (/agreement|license/i.test(text)) return "시스템 패키지 관리자에서 라이선스 동의가 필요합니다";
  if (/signature|checksum|hash mismatch/i.test(text)) return "무결성 검사에 실패했습니다";
  return "패키지 관리자 종료 코드: " + result.code;
}

async function install(tool, dep, run, binDirs) {
  const pkg = dep[tool.id];
  const options = { timeoutMs: 300000, cwd: win ? process.env.SystemRoot : "/" };
  let args;
  if (tool.id === "brew") {
    options.env = { ...process.env, HOMEBREW_NO_AUTO_UPDATE: "1", HOMEBREW_NO_INSTALL_CLEANUP: "1",
      HOMEBREW_NO_INSTALL_UPGRADE: "1", HOMEBREW_NO_INSTALLED_DEPENDENTS_CHECK: "1" };
    args = ["install", "--formula", pkg];
  } else if (tool.id === "winget") {
    args = ["install", "--id", pkg, "--exact", "--source", "winget", "--scope", "user",
      "--no-upgrade", "--disable-interactivity"];
  } else {
    options.env = { ...process.env, LC_ALL: "C", DEBIAN_FRONTEND: "noninteractive" };
    args = ["--no-upgrade", "--no-remove", "--no-install-recommends", "-y", "install", pkg];
    const plan = await run(tool.file, ["--simulate", ...args], options);
    if (plan.code !== 0) return failure(plan);
    if (!/^0 upgraded, \d+ newly installed, 0 to remove,/m.test(plan.stdout) ||
        /^(Remv |Inst \S+ \[)|not fully installed or removed/m.test(plan.stdout)) return "기존 소프트웨어가 변경되므로 중단했습니다";
  }
  const result = await run(tool.file, args, options);
  if (result.code !== 0) return failure(result);
  if (!executable(dep, binDirs).present) return "설치 후에도 찾지 못했습니다. 호스트 검색 경로를 확인해 주세요";
  return "";
}

const jobKey = Symbol.for("dsh-purge.ordinary-dependencies");

export function environmentRequest(root, request, run) {
  const tool = manager();
  const config = settings(root);
  if (config.error) tool.blocked = "설정된 디렉터리를 확인할 수 없어 설치를 일시 중지했습니다. 환경 설정을 확인해 주세요.";
  const items = inspect(tool, config.binDirs || []);
  if (request.op === "ordinaryInstall") {
    const ids = request.ids;
    if (request.confirmed !== true || Object.keys(request).some(key => !["op", "confirmed", "ids"].includes(key)) ||
        !Array.isArray(ids) || !ids.length ||
        ids.length > dependencies.length || new Set(ids).size !== ids.length ||
        ids.some(id => !items.some(item => item.id === id && item.installable))) {
      throw Error("설치 항목이 확인되지 않았거나 이미 존재하거나 환경이 변경되었습니다. 자체 점검을 다시 실행해 주세요.");
    }
    if (globalThis[jobKey]?.running) throw Error("이미 설치가 진행 중입니다. 잠시 후 결과를 확인해 주세요.");
    const job = globalThis[jobKey] = { running: true, results: [], current: "" };
    const execute = async () => {
      for (const dep of dependencies.filter(dep => ids.includes(dep.id))) {
        job.current = dep.label;
        const current = settings(root);
        const check = current.error ? current : executable(dep, current.binDirs);
        if (check.present) {
          job.results.push({ label: dep.label, status: "이미 존재함, 건너뜀" });
          continue;
        }
        const error = check.error || await install(tool, dep, run, current.binDirs);
        job.results.push({ label: dep.label, error, status: error ? "" : "설치 및 재확인 완료" });
        if (error) break;
      }
    };
    execute().catch(() => { job.error = job.current + " 설치 프로세스가 비정상적으로 종료되었습니다. 자체 점검을 다시 실행해 주세요." })
      .finally(() => {
        for (const dep of dependencies) {
          if (ids.includes(dep.id) && !job.results.some(item => item.label === dep.label)) {
            job.results.push({ label: dep.label, status: "설치가 중단되어 완료되지 않았습니다" });
          }
        }
        job.running = false;
        job.current = "";
      });
  }
  return { ok: true, platform: process.platform, checks: runtimeChecks(root, config), items,
    manager: tool.label, blocked: tool.blocked, job: globalThis[jobKey] || null };
}
