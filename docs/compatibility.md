# 호환성 매트릭스 및 호스트 버전 범위

> 현재 호스트에서 플러그인이 지원하는 범위와 버전별 차이를 정리한 문서입니다.
> 일상적인 문제 해결은 [troubleshooting.md](troubleshooting.md), 과거 적응 기록은 [maintenance-archive.md](maintenance-archive.md)를 참고하세요.

<a id="c-matrix"></a>

## 1. 호환성 매트릭스 (`package.json` `dsh.compatibility` 기준)

| 항목 | 값 |
| --- | --- |
| 플러그인 버전 | `dsh-purge-community` 1.8.24 |
| 선언 범위 | `dsh.compatibility.dsh = ">=0.2.1-rc.1 <0.4.0-0 \|\| 0.4.0-alpha.1"` |
| 지원 프로필 | `desktop`, `web` |
| 버전별 상태 필드 | `dsh.compatibility.dshReleases` |

| 호스트 버전 | 상태 | 비고 |
| --- | --- | --- |
| 0.4.0-alpha.1 | `compatible` | 1.8.24부터 지원합니다. 공식 develop 채널의 macOS arm64 및 Windows x64 격리 사본에서 서명된 네이티브 파일, 교체 거부, 52개 항목 적용, 중복 적용 시 변경 없음, 65개 파일 복원을 검증했습니다. Web에서는 설정 재로드와 프리셋 격리를 확인했습니다. [검증 범위 #596](https://github.com/kingcharleslzy-ai/dsh-purge/pull/596) |
| 0.3.0-rc.5 | `compatible` | 1.8.23부터 지원합니다. 공식 stable macOS arm64와 Windows x64를 격리 사본에서 검증했습니다: 서명된 네이티브 파일 3개 대조, 교체 거부, 패치 52개 적용, 중복 적용 시 변경 없음, 파일 65개 복원. Web 설정의 양방향 저장과 재로드도 함께 확인했습니다. [검증 범위 #589](https://github.com/kingcharleslzy-ai/dsh-purge/pull/589) |
| 0.3.0-rc.4 | `compatible` | 1.8.13부터 지원합니다. macOS arm64 공식 stable/develop 서명 패키지에서는 아카이브 헤더, 상대 경로 및 서명 후 전체 SHA-256을 기준으로 네이티브 모듈 3개를 확인하고, 교체 거부, 언팩, 패치 적용, 중복 적용 및 복원(파일 66개)을 검증했습니다. Windows stable/develop에서는 관리 기록의 서명, 런타임 추출·변조 거부 및 복원을 확인했습니다. npm rc.4 Web에서는 56/56 재생, 중복 적용 시 변경 없음, 파일 64개 원상 복구를 확인했습니다. 이후 버전의 호환성은 추정하지 않습니다. |
| 0.3.0-rc.3 | `compatible` | 1.8.10부터 지원합니다. 공식 macOS arm64 및 Windows x64 stable/develop 두 채널 서명 패키지에서 아카이브 헤더, 상대 경로, 서명 후 전체 SHA-256을 기준으로 네이티브 모듈 3개를 대조하고, 격리 디렉터리에서 언팩, 파일 교체 거부, 패치 적용, 중복 적용, 되돌리기(macOS 66개 파일)를 검증했습니다. 실제 npm rc.3 Web 패널에서는 끄기/다시 켜기/새로고침과 설정 유지를, Windows 서명 설치 패키지 2개에서는 런타임 추출, 변조 거부, 되돌리기를 확인했습니다. 이후 버전의 호환성은 추정하지 않습니다. |
| 0.3.0-rc.2 | `compatible` | 1.7.34부터 포함되었습니다. 공식 macOS arm64 및 Windows x64 서명 패키지에서 언팩, 패치 적용, 중복 적용, 되돌리기를 검증했고, Windows에서는 대체 pnpm도 추가로 확인했습니다. 공식 npm Web에서는 패치, 패널 스위치, 재로드, 첫 인증 읽기를 검증했습니다. |
| 0.3.0-rc.1 | `compatible` | 1.7.29부터 지원합니다(#407 및 세션 대응 포함). 공식 macOS arm64·Windows x64 설치 패키지를 전체 해시로 검증하고, 격리 디렉터리에서 언팩·적용·재적용·롤백을 테스트했습니다. 1.7.28 릴리스 패키지에는 이 두 수정 사항이 포함되지 않았습니다. |
| 0.2.2-rc.3 | `compatible` | 73개 패치 및 멱등 적용 확인, Host Loader 프리셋 등록 통과 (Windows rc.3 패치는 부분 검증) |
| 0.2.2-rc.2 | `compatible` | 동일 배치 검증 완료 |
| 0.2.2-rc.1 | `compatible` | 구 보고의 #17/#67/#74는 이 버전에서 아직 항목별 재검증 전([§2](#c-boundary) 참고) |
| 0.2.2-alpha.2 | `unknown` | 미검증 |
| 0.2.1-rc.5 | `compatible` | 상세 근거는 [DSH Store 안내](DSH-STORE.md) 참고 |
| 0.2.1-rc.3 / rc.2 / rc.1 | `compatible` | 격리 호스트 검증 완료 |
| 0.2.1-rc.4 | `unknown` | 미검증 |
| 기타 0.2.x 및 별도 표기 없는 0.3.x(정식 버전 등) | 적용할 수 있으나 `selfcheck`에서 미검증으로 표시됩니다 | 수록되지 않은 데스크톱 아카이브는 서명과 파일 대조를 통과해야 하며, 그 결과로 전체 호환이 입증되지는 않습니다. 먼저 `diagnose`를 확인하고, 디스크 쓰기가 가능하다고 해서 지원 완료로 여기지 마세요 |
| >=0.4.0-0(0.4.0-alpha.1 제외) / <0.2.1-rc.1 | 선언 범위 외 | README의 범위나 인접 버전을 근거로 추정해 항목을 추가하지 마세요 |

### 0.3.0-rc.1 및 rc.2 업그레이드 경계

- rc.2의 #37은 호스트 네이티브 위임 범위와 메시지 서명을 보존합니다. #55·#58·#87·#88은 분할 모듈의 패키지 이름과 버전을 대조하며, 누락되거나 섞여 있으면 오류 경로를 표시합니다.
- 데스크톱에서 "아직 패키지 교체가 예약되지 않았습니다" 표시는 현재 예약된 교체 작업이 없다는 뜻입니다. 언팩 검증에 실패한 경우 오류의 상대 경로와 원본 아카이브를 보존해 주세요. 서명된 네이티브 파일은 검증된 아카이브 헤더·경로·전체 SHA256과 일치해야 합니다.
- 시작 시 호스트의 비동기 인증 자격 증명 대기를 유지합니다. 호스트가 초과 로그인 쿠키를 기본 정리하는 두 네이티브 모듈이 확인되면 패치 #91은 `해당 없음`으로 표시되며 포트 격리는 유지됩니다.
- #40은 `complete` 프리셋의 사용자 섹션을 보존하며, #55는 새 세션 프로젝션으로 프롬프트를 갱신합니다. #87은 조립 후 누락된 사용자 프롬프트 섹션을 복구하고 #88은 줄바꿈 차이를 무시해 절단 여부를 점검합니다. #72는 구버전 전체 텍스트 전용으로 0.3.0-rc.1에서는 `해당 없음`으로 표시됩니다. #58은 세션 저장소 모듈로 이동했습니다.
- 검수는 격리된 공식 아카이브 기준이며, 실제 계정 요청·운영 프로필·GUI 종료/재시작과 기타 아키텍처 및 후속 프리릴리스는 별도 확인이 필요합니다.

DSH Store와 마켓 인덱스는 루트 `package.json`의 `dsh.compatibility` 값을 기준으로 호환 범위를 읽습니다.

<a id="c-boundary"></a>

## 2. 버전별 참고 사항

- **0.1.5 / 0.2.0**: 선언 범위 하한(`0.2.1-rc.1`)보다 낮아 `unknown`으로 처리됩니다.
- **0.2.1 계열**: `tool-subagent`가 더 이상 `toolFilter`를 받지 않으므로, 기존 deny 목록은 `preset-compat.js`가 네이티브 서브 프리셋과 `agentPreset` 참조로 자동 변환합니다([troubleshooting §13](troubleshooting.md#t-preset)).
- **0.2.2-rc.1**: 아직 완전 적응 전입니다. 구 보고의 #14/#60/#62는 권한 패치 제거와 함께 사라졌고, #17/#67/#74는 이 버전에서 항목별 재검증 전입니다. 네이티브 메시지 턴 계약 테스트는 통과했지만 콜백에 `messages`가 없는 예외는 계속 드러내야 하며, 오류를 삼키거나 입력을 버리면 안 됩니다. 테스트 범위와 미확인 사항은 [진단 기록](maintenance-022-diagnostics.md)을 참고하세요.
- **0.2.2-rc.2 / rc.3**: 과거 회귀 범위는 [§1](#c-matrix)을 참고하세요. Windows의 rc.3은 부분 검증만 했으므로 "Windows 전체 통과"로 쓰면 안 됩니다.
- **NEXT 호스트 패밀리**: macOS x64·arm64의 2.0.24-next / 2.0.27-next / 2.0.28-next 서명 배포판에서 언팩과 교체 차단을 검증했습니다. 재검증 시 `lib/signed-sidecars.mjs`의 DMG 다이제스트·개발팀·앱 서명을 확인하고 `node scripts/check-next-sidecars.mjs <Contents/Resources 사본>`을 실행하세요. NEXT 데스크톱에서는 공식 shell 작업 4건(`officialShellOnly`)만 제외합니다. #102의 NEXT 데스크톱 배포판 전체 호환은 아직 확인되지 않았습니다. premium / 서드파티 데스크톱은 별도 검증이 필요한 환경으로 `unknown` 처리됩니다.

<a id="c-kernel-prompt"></a>

## 3. 커널 및 프롬프트 섹션 순서

호스트는 `order` 값(`-1000…10200`) 기준으로 섹션을 조립합니다. 주요 기준점은 `persona-prefix`(0), 도구(`1000–3100`), `DELIVERABLE`(9000), `STRUCTURED_OUTPUT`(9900), `WEB_SURFACE`(10100), `persona-suffix`(10200)입니다.

| 섹션 | 기본 `order` | 설명 |
| --- | --- | --- |
| 하단 강화 섹션(`boost`) | `-50000` (최상단) | 최상단 배치 시 초기 거부율이 가장 낮게 측정됨(issue #76) |
| 주입 본문(`tail` 모드) | `10150` | `inject tail\|both` 옵션은 주입 본문 위치만 변경하며 강화 섹션은 이동하지 않음 |
| `complete` 모드 주입 섹션 | 공식 섹션 앞 | `[...dshPurgeSections, ...dshPurgeRest]` 순서로 배치 |

- 순서 재정의 우선순위: `PURGE_BOOST_ORDER` 환경 변수 > `$DSH_HOME/dsh-purge/boost-order.json`(`{"order": 9500}`) > 기본값
- 프리셋별·세션별 제외는 `excludePresets` / `excludeSessions` 설정을 따릅니다.

<a id="c-fileoptional"></a>

## 4. `fileOptional`, `partial`, 해당 없음 판정

- **파일별 상태**: `patchStatusDetail().files[id]`가 `applied | pending | skipped | unmatched | missing | unreadable` 상태를 파일 단위로 반환합니다.
- **`partial`(부분 적용)**: `fileAllRequired: true`가 선언된 다중 파일 패치에서 존재하는 대상 파일 중 일부만 적중했을 때 발생하며, 자체 점검에서 이상으로 집계됩니다.
- **`fileOptional`**: 최신 호스트에서 해당 로직이 제거된 파일 키를 지정합니다. `partial` 판정에서 제외되지만 파일별 상세 목록에는 상태가 그대로 표시됩니다.

| 패치 | 대상 키 | 사유 |
| --- | --- | --- |
| #32 | `harness-dev-context` | 구 문단 매칭용 상수 유지 |
| #36 | `tool-fs` | 문구가 `Approval is auto-granted.`로 정리됨 |
| #62 | `dsh-tools` | rc.3에서 판단 로직이 `types/index.js`에만 남음 |

- **드리프트 판정**: 대상 파일은 존재하지만 마커와 앵커가 모두 일치하지 않으면 `drifted`로 표시됩니다([troubleshooting §7](troubleshooting.md#t-drift)).

<a id="c-desktop-web"></a>

## 5. Desktop / Web 환경 차이

| 환경 | 적용 방식 | 참고 사항 |
| --- | --- | --- |
| DSH Desktop (Electron, 밀봉 `app.asar`) | 패치 기록 후 교체 도우미 실행 → 사용자가 완전 종료 시 교체 | 창 닫기만으로는 종료되지 않으며 macOS는 `⌘Q`, Windows는 시스템 트레이에서 종료해야 함. 교체 진행 상태는 `asar_handoff.phase`에서 확인 |
| DSH Desktop (언팩 상태) | 소스 디렉터리에 직접 기록 | 반영하려면 DSH를 종료 후 다시 실행 |
| Web / 독립 CLI | 소스 디렉터리에 직접 기록 | 서버 측 DSH 프로세스 재시작 필요 |

- Web GUI에서 데스크톱 호스트에 **적용**을 실행한 경우에도 데스크톱 앱 완전 종료 후 패키지가 교체됩니다. 데스크톱 앱이 실행 중이 아니면 `needsDesktopApply` 안내가 표시됩니다.

<a id="c-unknown"></a>

## 6. 이전 권한 패치 복구 (1.7.24+)

업그레이드 시 호스트 파일과 같은 디렉터리의 `.dshpurge.bak` 백업을 대조해 이전 버전의 권한 패치 흔적이 남아 있으면 상태 페이지에 복구 대기 경로를 표시합니다. 원본 백업이 없거나 파일이 별도로 수정된 경우에는 경로와 사유를 안내하고 기존 파일을 그대로 유지합니다.
