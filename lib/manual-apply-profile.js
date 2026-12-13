import { desktopResourcesForHost, resolveProfile } from "./instance.js";
import { detectSurface } from "./surface.js";

// A bundled CLI may run a Web session in an Electron process. Resolve the
// same profile as Maintenance before desktop cleanup, extraction or backup.
export function manualApplyProfileError(state, options = {}) {
  const caller = detectSurface(options);
  const desktop = state.surface === "desktop" || desktopResourcesForHost(state.ai_base);
  if (!desktop && caller !== "desktop") return "";
  if (state.surface === "web" && caller === "desktop")
    return "데스크톱 프로세스와 Web 대상이 일치하지 않아 적용을 중단했습니다. 호스트 진입점을 확인해 주세요.";
  if (caller !== "desktop")
    return "현재 프로세스가 데스크톱 호스트가 아니어서 데스크톱 설치본 쓰기가 차단되었습니다. 해당 데스크톱 인스턴스에서 진행해 주세요.";
  let profile;
  try {
    profile = resolveProfile(state.dsh_home, options);
  } catch (error) {
    return "데스크톱 앱 대상을 확인할 수 없어 데스크톱 설치본에 쓰지 않았습니다. " + error.message;
  }
  if (/^(web|tui|headless)$/i.test(profile.name))
    return "현재 프로필이 " + profile.name + "이므로 데스크톱 설치본 쓰기가 차단되었습니다. 실행 진입점과 DSH_PROFILE을 확인해 주세요.";
  return "";
}
