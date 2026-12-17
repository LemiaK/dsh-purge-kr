// A running 1.7.33 host may have cached the unversioned module before the plugin update.
import { prepareWindowsUpgrade } from "./desktop-runtime.mjs?guard=280-1";
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { setTimeout as delay } from "node:timers/promises";

// Missing/quarantined update components must stop the handoff before quit.
export function verifyUpdateHelpers(files) {
  for (const file of files) {
    try {
      const stat = fs.lstatSync(file);
      if (!stat.isFile() || !stat.size) throw Error("empty or non-regular file");
      fs.accessSync(file, fs.constants.R_OK);
    } catch (cause) {
      throw Error("공식 업데이트 구성 요소가 누락되었거나 읽을 수 없습니다(" + file + "). 인계를 중단했습니다. 플러그인 무결성과 보안 소프트웨어의 격리 기록을 확인해 주세요. 원본 오류: " + cause.message, {cause});
    }
  }
}

// The launcher can stop before the worker even creates its first record.
// Do not send users to a nonexistent log or infer the policy from exit code 1.
export function handoffError(reason, log, launcher, script) {
  verifyUpdateHelpers([launcher, script]);
  try {
    const info = fs.lstatSync(log);
    if (!info.isFile()) throw Error("일반 파일이 아닙니다");
    if (info.size) return new Error(reason + ". 인계 로그를 확인해 주세요: " + log);
  } catch (error) {
    if (error.code !== "ENOENT") return new Error(reason + ". 인계 로그를 읽을 수 없습니다: " + log + ". 원본 오류: " + error.message, {cause:error});
  }
  return new Error(reason + ". 인계 도우미가 아직 로그를 쓰지 않았고, DSH 종료도 확인되지 않았습니다. Windows 스크립트 실행 정책과 보안 소프트웨어 기록을 확인하거나 같은 버전의 공식 서명 설치 관리자로 수동 업데이트해 주세요. 도우미 파일: " + launcher + ", " + script);
}

// All executable and release metadata come from the update that the host confirmed.
export async function handoffOfficialInstaller(owner, exe, home) {
  const download = owner.updater.downloadedUpdateHelper;
  const version = owner.candidate;
  const installer = owner.updater.installerPath;
  const sha512 = download?.fileInfo?.info?.sha512;
  if (!installer || !path.isAbsolute(installer) || download?.file !== installer ||
      !version || download.versionInfo?.version !== version || !/^[A-Za-z0-9+/]{86}==$/.test(sha512 ?? "")) {
    throw new Error("공식 업데이터에 확인된 설치 패키지, 버전 또는 SHA512가 없습니다. 업데이트를 다시 확인하고 다운로드해 주세요.");
  }
  prepareWindowsUpgrade(path.join(path.dirname(exe), "resources"));
  if (download.packageFile || download.downloadedFileInfo?.isAdminRightsRequired) {
    // The vendor updater owns split packages and elevation.
    owner.updater.quitAndInstall(true, false);
    return false;
  }
  const logDir = path.join(home, "logs", "official-installer");
  fs.mkdirSync(logDir, { recursive: true });
  const log = path.join(fs.mkdtempSync(path.join(logDir, "update-")), "result.jsonl");
  const script = fileURLToPath(new URL("./official-installer.ps1", import.meta.url));
  const shell = path.join(process.env.SystemRoot, "System32", "wscript.exe");
  const launcher = fileURLToPath(new URL("./official-installer-launch.jsw", import.meta.url));
  verifyUpdateHelpers([launcher, script]);
  const child = spawn(shell, ["//B", "//nologo", "//E:JScript", launcher], {
    cwd: os.tmpdir(), windowsHide: true, detached: true, stdio: "ignore",
    env: { ...process.env, DSH_UPDATE_WORKER: script, DSH_UPDATE_EXE: exe, DSH_UPDATE_FILE: installer,
      DSH_UPDATE_VERSION: version, DSH_UPDATE_HASH: sha512, DSH_UPDATE_LOG: log, DSH_UPDATE_PARENT: String(process.pid) },
  });
  let launchError;
  child.once("error", error => { launchError = error; });
  child.unref();
  const deadline = Date.now() + 120000;
  while (Date.now() < deadline) {
    if (launchError) throw launchError;
    if (fs.existsSync(log)) {
      const content = fs.readFileSync(log, "utf8");
      // Only complete records are published to the coordinator.
      const last = content.split(/\r?\n/).slice(0, -1).at(-1);
      if (last) {
        const state = JSON.parse(last);
        if (state.phase === "failed") throw new Error(state.detail + " (" + log + ")");
        if (state.phase === "waiting-for-exit") {
          fs.writeFileSync(log + ".confirmed", "", {flag: "wx"});
          return true;
        }
      }
    }
    if (child.exitCode !== null || child.signalCode) {
      throw handoffError(`공식 설치 관리자 인계 도우미가 조기 종료되었습니다(${child.exitCode ?? child.signalCode})`, log, launcher, script);
    }
    await delay(150);
  }
  throw handoffError("공식 설치 관리자 인계 시간이 초과되었습니다", log, launcher, script);
}
