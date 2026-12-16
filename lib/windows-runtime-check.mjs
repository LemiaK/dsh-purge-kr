// Read-only check shared by status, manual apply, CLI and upgrade reapply.
import path from "node:path";
import {createHash} from "node:crypto";
import {diskFs} from "./extract-asar.js";
import {assertNoLinkedDescendants} from "./path-boundary.js";
import {desktopResourcesForHost} from "./instance.js";
import {desktopIdentity, sealedHostEvidence} from "./desktop-identity.js";
import {windowsDesktopPaths, physicalResources} from "./windows-runtime-paths.mjs";
import {windowsRuntimes} from "./windows-runtime-releases.mjs";

const fs = diskFs();
const stat = file => fs.lstatSync(file, {throwIfNoEntry:false});
export const sha256 = bytes => createHash("sha256").update(bytes).digest("hex");
export const repairLock = resources => path.join(resources, ".purge-runtime-repair.lock");

export function runtimeVersion(resources) {
  const sealed = sealedHostEvidence(resources);
  if (sealed) {
    if (sealed.version && sealed.version === sealed.promptVersion) return sealed.version;
    throw Error("아카이브 안의 호스트 버전이 일치하지 않아 런타임 복구를 중단했습니다");
  }
  const manifest = path.join(resources,"app/dsh/node_modules/@deepseek-ai/dsh-desktop-host/package.json");
  const pkg = JSON.parse(fs.readFileSync(assertNoLinkedDescendants(resources,manifest,fs),"utf8"));
  if (pkg.name !== "@deepseek-ai/dsh-desktop-host" || !pkg.version) throw Error("데스크톱 버전을 확인할 수 없습니다: " + manifest);
  return pkg.version;
}

// Avoid walking the whole Python environment on every status refresh.
const required = [
  "runtime.json", "dependencies/pnpm/bin/pnpm.mjs", "dependencies/pnpm/dist/pnpm.mjs",
  "dependencies/node/bin/node.exe", "dependencies/python/python.exe", "dependencies/python/python312.dll",
];
export function inspectRuntime(resources, version, home, arch = process.arch) {
  const runtime = path.join(resources, "runtime");
  const primary = path.join(runtime, "primary-runtime");
  const release = arch === "x64" && windowsRuntimes.get(version);
  const problem = (code, file, error, repairable = true) => ({
    code, version, path:file, repairable:!!release && repairable,
    error: error + " (" + file + "). " + (release && repairable
      ? "Purge 상태 페이지에서 런타임을 복구한 뒤 다시 적용해 주세요."
      : "원본 파일을 유지했습니다. 디렉터리와 같은 버전의 공식 설치 패키지를 확인하고, 재귀 삭제하지 마세요."),
  });
  try {
    assertNoLinkedDescendants(resources, runtime, fs);
    const entry = stat(primary);
    if (entry?.isSymbolicLink()) {
      const target = fs.readlinkSync(primary);
      const expected = home && path.join(home,"dsh-runtimes","dsh-primary-runtime");
      const known = expected && path.isAbsolute(target) && !path.relative(expected,target);
      return {...problem("linked_primary",primary,"데스크톱 런타임에 디렉터리 정션이 있어 업그레이드가 외부 캐시에 영향을 줄 수 있습니다",known === true), target};
    }
    if (!entry?.isDirectory()) return problem("missing_primary",primary,"런타임 디렉터리가 없습니다", !entry);
    // Other releases may use different component layouts. Keep their existing
    // pnpm check and do not authorize restoring a neighboring version.
    for (const rel of release ? required : ["dependencies/pnpm/bin/pnpm.mjs"]) {
      const file = assertNoLinkedDescendants(resources,path.join(primary,rel),fs);
      const info = stat(file);
      if (!info?.isFile() || !info.size) return problem("missing_component",file,"런타임 파일이 없거나 불완전합니다");
      fs.accessSync(file, fs.constants.R_OK);
    }
    if (release) {
      const file = path.join(primary,"runtime.json");
      if (sha256(fs.readFileSync(file)) !== release.metadata)
        return problem("wrong_runtime",file,"런타임 매니페스트가 Windows x64 데스크톱 " + version + " 버전과 일치하지 않습니다");
      for (const rel of ["cli/bin/dsh.cmd","bin/node.cmd"]) {
        const file = assertNoLinkedDescendants(resources,path.join(runtime,rel),fs);
        const info = stat(file);
        if (!info?.isFile() || !info.size) return problem("missing_cli",file,"데스크톱 명령 진입점이 없습니다");
        fs.accessSync(file,fs.constants.R_OK);
      }
    }
    return null;
  } catch (error) {
    return problem("runtime_unreadable",error.path || runtime,"런타임을 안전하게 읽을 수 없습니다: " + error.message,false);
  }
}

export function runtimeIssue(state) {
  if (process.platform !== "win32") return null;
  const base = desktopResourcesForHost(state.ai_base);
  const exe = state.desktop_exe;
  let resources = base || (state.surface === "desktop" && exe && path.join(path.dirname(exe),"resources"));
  if (!resources) return null;
  try {
    if (desktopIdentity(resources)?.kind !== "bundled-host") return null;
    resources = exe ? windowsDesktopPaths(resources,exe).resources : physicalResources(resources);
    if (stat(repairLock(resources))) throw Error("런타임 복구가 아직 끝나지 않았습니다. 확인해 주세요: " + repairLock(resources));
    const version = runtimeVersion(resources);
    if (!windowsRuntimes.has(version) || process.arch !== "x64") {
      // Do not assume the flat layout on unknown or architecture-specific builds.
      if (!stat(path.join(resources,"runtime/primary-runtime"))?.isSymbolicLink()) return null;
    }
    return inspectRuntime(resources,version,state.dsh_home);
  } catch (error) {
    return {code:"runtime_unverified",repairable:false,path:resources,error:"데스크톱 런타임을 확인할 수 없습니다: " + error.message};
  }
}

export function requireRuntime(state) {
  const issue = runtimeIssue(state);
  if (issue) throw Object.assign(Error(issue.error),{runtimeIssue:issue});
}
