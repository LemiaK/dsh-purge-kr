import path from "node:path";
import {diskFs} from "./extract-asar.js";

// A package manager can alias the *installation* directory (Scoop's current).
// Never equate installations by version or by the name of the executable.
// Resolve disk paths only up to resources, never virtual entries inside ASAR.
export function physicalResources(directory, io = diskFs()) {
  if (!path.isAbsolute(directory) || path.basename(directory).toLowerCase() !== "resources" ||
      !io.lstatSync(directory).isDirectory()) {
    throw Error("데스크톱 리소스 경로가 독립된 resources 디렉터리가 아닙니다: " + directory);
  }
  return io.realpathSync(directory);
}

export function windowsDesktopPaths(directory, exe, io = diskFs()) {
  const resources = physicalResources(directory, io);
  if (!path.isAbsolute(exe) || !io.lstatSync(exe).isFile()) throw Error("데스크톱 프로그램 경로가 유효하지 않습니다: " + exe);
  const physicalExe = io.realpathSync(exe);
  if (path.relative(resources, path.join(path.dirname(physicalExe), "resources"))) {
    throw Error("현재 데스크톱이 선택한 대상과 일치하지 않습니다. 데스크톱 프로그램과 리소스 디렉터리를 확인해 주세요: " + physicalExe + " / " + resources);
  }
  return {resources, exe:physicalExe};
}
