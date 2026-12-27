# 문제 해결 가이드 (Purge Community)

> §0의 증상별 요약 표에서 해당하는 항목을 찾아 바로 이동하세요.
> 호스트 버전별 호환 범위는 [compatibility.md](compatibility.md), 과거 작업 기록은 [maintenance-archive.md](maintenance-archive.md)를 참고하세요.

<a id="t-symptom"></a>

## 0. 3단계 구조와 증상별 요약

Purge의 적용 흐름은 **설치 → 패치 적용 → 재시작(로드)** 3단계로 나뉩니다. 설치만으로 패치가 자동 적용되거나 DSH가 재시작되지 않으며, 디스크에 패치를 기록한 뒤 DSH를 재시작해야 실제 프로세스에 반영됩니다.

| 증상 | 먼저 실행할 명령 | 확인할 항목 | 해결 방법 |
| --- | --- | --- | --- |
| 적용된 패치 수가 전체보다 적음 | `selfcheck --json` | `layers[].state` | `pending`이면 **적용** 클릭, `broken`이면 `diagnose` 실행([§6](#t-diagnose)) |
| 전부 `missing_file`로 표시됨 | `status` | `ai_base` 비어 있음 | 호스트 미언팩 상태 — **적용** 후 재시작 |
| 모델이 계속 거부하거나 확인을 요청함 | `probe new` | 프로브 표식 출력 여부 | 출력되면 프리셋/강화 섹션 확인, 안 나오면 주입 계층 점검([§9](#t-refusal)) |
| DSH 업데이트 직후 패치가 풀림 | `status` | `asar_still_sealed` | **적용** → 완전 종료 후 재실행 → `selfcheck` |
| 패널과 백엔드 버전 불일치 경고 | 상단 경고 배너 + `status` | 실행 버전 vs 디스크 버전 | 같은 버전으로 업데이트한 뒤 DSH 재시작 |
| `상태 읽기 실패: timeout` | 새로고침 | 일시적 지연 여부 | [§12](#t-timeout) 참고 |
| `unmatched` / `drifted` 표시 | `diagnose` | 파일·행 번호·후보 위치 | [§7](#t-drift) 참고 |
| `desktop_entry` 오류 | `diagnose` | 실패 코드 | [§6](#t-diagnose) 참고 |
| 유지보수 잠금으로 작업 차단 | 패널 + `audit` | 잠금 프로세스 생존 여부 | [§7](#t-lock) 참고 |
| CLI 실행 권한 오류 | 파일 권한 확인 | `0600` / `0755` | [§8](#t-cli-perm) 참고 |
| 원래 상태로 되돌리기 | — | — | 패치만 해제: `revert` / 플러그인 복원: `rollback <id>` |

<a id="t-install"></a>

## 1. 설치 및 업데이트 실패

최초 설치는 DSH 공식 UI/마켓 또는 `dsh plugin --profile <프로필> add <고정 버전 TGZ URL>`을 사용하세요. 이미 구 `dsh-purge`나 독립 패널이 설치되어 있다면 먼저 제거하지 말고 커뮤니티 설치기(`scripts/install.sh` / `scripts/install.ps1`)로 마이그레이션하세요.

| 오류 메시지 | 원인 | 조치 |
| --- | --- | --- |
| `ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION` | 공개 미러와 npm 공식 메타데이터 불일치(`@dsh-ops/bash-win32-x64` 등) | 설치기가 해당 공개 패키지에 한해 공식 레지스트리로 1회 재시도합니다. 해결되지 않으면 로그를 확인해 주세요. |
| 마켓 JSON 최초 설치 실패 | 플러그인이 로드되기 전 호스트 설치기 단계에서 발생 | 설치 소스를 공식 npm 레지스트리로 변경하거나 커뮤니티 설치기를 사용하세요. |
| 무결성/신뢰/사설 레지스트리 오류 | 패키지 검증 실패 또는 레지스트리 설정 문제 | 로그와 스냅샷을 확인하고, `minimumReleaseAge=0`이나 검증 우회 옵션은 사용하지 마세요. |
| `Cannot find package 'dsh-purge'` | 구 진입점 참조 또는 프로필 불일치 | [§14](#t-startup) 참고 |

실패 시 반환된 `backup_id`로 `purge-community rollback <id>`를 실행하면 기존 프롬프트와 설정을 유지한 채 복원할 수 있습니다.

<a id="t-update-net"></a>

## 2. 업데이트 네트워크·프록시·미러

- **프록시 우선순위**: `PURGE_HTTPS_PROXY` → `HTTPS_PROXY` / `HTTP_PROXY` → Windows 시스템 프록시(정적 설정) 순서로 적용되며 `NO_PROXY`를 따릅니다.
- **업데이트 채널 설정**: 패널에서 설정한 프록시와 GitHub 토큰은 `$DSH_HOME/dsh-purge/update-channel.json`에 저장되며, 플러그인 업데이트 요청에만 사용됩니다. 입력란을 비워 두면 시스템 프록시 환경을 따릅니다.
- **GitHub 미러(`mirrorUrl`)**: 릴리스 조회와 다운로드에만 사용되며 GitHub 토큰은 미러로 전송되지 않습니다. 무결성 검증값(SHA256)은 항상 공식 GitHub에서 확인합니다.
- **다운로드 타임아웃**: `PURGE_DOWNLOAD_TIMEOUT_MS`로 조정할 수 있습니다(기본 180,000ms, 범위 30,000~900,000ms).
- **구버전에서 주입 해제 후 상태 404 및 스위치 비활성화**: 구버전에서 **프롬프트 주입 사용**을 끈 뒤 상태 페이지가 404를 반환하고 스위치가 비활성화된 경우, **프롬프트 → 주입 및 계층 설정**에서 다시 불러오기를 실행해 스위치를 복구하거나 1.7.33 이상으로 업데이트해 주세요. 호스트 복원이나 플러그인 재설치는 필요하지 않습니다.
- **`fetch failed` 오류**: 일시적 네트워크 오류(408/429/5xx 등)는 최대 2회 fetch 재시도 후 시스템 `curl`로 1회 폴백합니다. 인증서·SHA256·404 등 영구 오류는 즉시 중단하고 실패 단계와 오류 코드를 출력합니다.

<a id="t-windows-repack"></a>

## 3. Windows 패키지 교체 (`app.asar`)

- 밀봉된 데스크톱 앱에서 **적용**을 누르면 패치를 디스크에 기록하고 교체 도우미를 실행합니다. 창을 닫는 것만으로는 종료되지 않으므로 **시스템 트레이에서 DSH를 완전히 종료**한 뒤 교체가 끝나면 다시 실행하세요.
- `/dsh-purge/status`의 `asar_handoff.phase`로 진행 상태를 확인할 수 있습니다: `starting`(시작 요청) → `ready` / `waiting_for_quit`(종료 대기) → `complete`(교체 완료).
- `failed` / `expired` / `helper_stopped` 상태가 되면 `resources/app.asar.purge-handoff.json`과 `.log`(필요 시 `.json.broker.log`, `.json.launch.log`)에서 상세 원인과 Win32 오류 코드를 확인하세요.
- Windows에서 `broker_exit_code=1`이 표시되면 먼저 패널의 실패 단계를 확인하세요. 시작 브로커, 프로세스 확인, 도우미 생성, 도우미가 준비를 확인하기 전 종료, 확인 대기 시간 초과를 각각 기록합니다. 실제로 확인한 도우미 종료 코드만 도우미의 종료 코드로 표시하며, `unknown`은 확인할 수 없음을 뜻합니다.
- 문의할 때는 실패 시각과 설치 디렉터리의 `resources/app.asar.purge-handoff.json.broker.log` 끝부분에서 이번 작업에 해당하는 오류 줄을 첨부해 주세요. 파일이 비어 있거나 없다면 그 사실도 알려 주시고, 개인 경로는 가린 뒤 보내 주세요. 전체 설정이나 세션 기록은 올리지 마세요.
- Windows에서 심볼릭 링크/Junction 정리는 링크를 따라가지 않는 `removeTreeNoFollow`를 사용합니다.

<a id="t-macos-repack"></a>

## 4. macOS 수동 종료 후 교체

- **적용** 후 `asar_handoff.phase`가 `waiting_for_quit`으로 표시되면 `⌘Q`로 DSH를 완전히 종료하고, 교체 완료(`complete`) 후 다시 실행하세요.
- 터미널에서 동일 인스턴스를 진단할 때는 해당 앱의 CLI 경로와 프로필을 명시합니다.

```sh
PURGE_DSH_CLI='/Applications/DeepSeek Harness.app/Contents/Resources/app/dsh/node_modules/@deepseek-ai/dsh-desktop-host/lib/cli.js' \
  purge-community host-status --profile desktop
```

<a id="t-unpack"></a>

## 5. 언팩 후 플러그인 재설치가 안 될 때

- **Windows 업데이트·롤백 시 `resources/runtime/primary-runtime/dependencies/pnpm/bin/pnpm.mjs` 누락**: 검증된 공식 Windows x64 `0.2.2-rc.5` 및 `0.3.0-rc.1`에서 `runtime` 디렉터리가 비어 있거나 없으면, Purge 유지보수 도구가 현재 `DSH_HOME` 아래 `dsh-runtimes/dsh-primary-runtime`의 버전과 pnpm 무결성 해시를 검증한 뒤 해당 작업에 한해 임시 사본을 사용합니다. 수동으로 `primary-runtime` 정션을 연결한 경우에도 동일한 검증을 통과해야 하며 기존 링크는 보존됩니다. 검증에 실패하거나 디렉터리가 손상된 경우, 먼저 [Windows 동일 경로 업그레이드 안내](INSTALLATION.md#windows-same-path-upgrade)에서 구 정션 문제를 확인한 뒤 동일 버전·아키텍처의 공식 서명 설치기로 런타임을 복구해 주세요.
- **macOS 패키지 교체 시 `/bin/ps ETIMEDOUT`**: 도우미가 최대 3회 재시도하며, 3회 연속 종료 확인에 실패하면 원본 `app.asar`를 보존합니다. 상태 페이지에서 실행 진입점과 교체 상세를 확인하고, 아직 `app.asar`에서 실행 중이라면 `app/`의 기록 수만으로 로드 여부를 판단하지 마세요. 프로세스 조회가 복구된 뒤 다시 적용하고 `⌘Q`로 완전히 종료해 주세요.
- **량신(dsh-liangshen) 0.4.25 `minimal-prompt.mjs`**: 상태 페이지에 필터 조건과 파일별 결과를 별도로 표시합니다. 기존 패치 #28은 `tool-bootstrap.mjs`만 검사하므로 `해당 없음`으로 표시되더라도 새 필터 결과를 함께 확인해 주세요.
- **Windows 구 `app/runtime` 정션**: 동일 경로 업그레이드 시 새 `runtime`이 비워질 수 있으므로 [Windows 동일 경로 업그레이드 안내](INSTALLATION.md#windows-same-path-upgrade)에 따라 업그레이드 전에 먼저 다시 적용해 정션을 정리해 주세요. 정션을 수동으로 생성하거나 재귀 삭제하지 마세요.
- 최신 커뮤니티 설치기를 실행하면 깨진 링크를 백업한 뒤 자동으로 복구합니다.
- 사용자 지정 경로에 설치한 DSH는 `DSH_APP`(macOS) 또는 `DSH_EXE`(Windows)로 경로를 지정해 주세요.

<a id="t-diagnose"></a>

## 6. 주요 진단 명령어

| 명령 | 용도 |
| --- | --- |
| `purge-community status` | `ai_base`, 패치 수, `asar_still_sealed` 확인 |
| `purge-community selfcheck [--json]` | 25계층 상태 확인(`broken` 발생 시 종료 코드 1) |
| `purge-community host-status` | 디스크 레이아웃과 현재 프로세스 진입점 일치 여부 확인 |
| `purge-community diagnose` | 앵커 드리프트(파일·행 번호·후보 위치) 및 `desktop_entry` 진단 |
| `purge-community audit --limit 20` | 최근 작업 이력 확인 |

- 독립 CLI 실행 시 `host-status`가 `unknown_runtime`을 반환하면 `DSH_BASE`나 `PURGE_DSH_CLI`를 지정해 대상 인스턴스를 맞춰 주세요.
- `desktop_entry`에서 `missing_entry`, `invalid_manifest`, `invalid_main` 등의 오류가 나오면 `diagnose` 출력 내용을 확인해 원인을 점검하세요.

<a id="t-drift"></a>
<a id="t-lock"></a>

## 7. 앵커 드리프트 및 유지보수 잠금

- **앵커 드리프트**: DSH 업데이트로 원본 코드가 바뀌면 해당 패치가 `drifted` 또는 `unmatched`로 표시됩니다. `purge-community diagnose`로 변경된 위치와 후보 스니펫을 확인한 뒤 `reanchor`로 임시 고정하거나 최신 플러그인 릴리스로 업데이트하세요.
- **적중 횟수 불일치(`hit_mismatch`)**: `expect: N`이 지정된 패치에서 실제 적중 수가 다르면 오적용을 막기 위해 해당 항목을 건너뛰고 오류를 기록합니다.
- **유지보수 잠금(`MAINTENANCE_BUSY` / `LOCK_UNREADABLE` / `LOCK_LOST`)**: 동시 쓰기를 막기 위한 잠금 디렉터리입니다. 이전 프로세스가 종료되었거나 PID가 재사용된 경우에만 자동으로 회수되며, 실행 중인 작업이 있을 때는 완료될 때까지 기다려 주세요.

<a id="t-cli-perm"></a>

## 8. CLI 실행 권한 및 파일 쓰기

- 기존 파일을 수정할 때 권한(`0600` 개인 설정, `0755` 실행 스크립트 등)을 그대로 유지하며 `lib/atomic-files.js`로 원자적 쓰기를 수행합니다.
- `apply` / `revert`가 0이 아닌 종료 코드로 실패하면 출력된 실패 항목을 먼저 확인해 주세요(단순 재시작만으로는 실패한 쓰기가 복구되지 않습니다).

<a id="t-apply"></a>
<a id="t-refusal"></a>

## 9. 적용 실패 및 모델 거부·빈 응답 처리

- **추론만 출력하고 본문 없이 종료되는 경우 (1.7.26+)**: 모델이 추론만 내보내고 본문·도구 호출 없이 `stop`으로 끝나면, 플러그인이 이를 `EMPTY_RESPONSE` 오류로 전환해 같은 요청 단계에서 호스트 재시도 정책을 따르도록 처리합니다.
- **적용 미완료(`complete: false`)**: 응답의 `failed`, `host_written`, `hook_restore_failed`, `cli_repair`, `cmd_flash` 필드를 확인해 실제 원인을 파악하세요. `Desktop CLI runtime repair failed`가 발생하면 같은 응답의 `cli_repair`를 확인해 주세요. Windows에서는 식별된 언팩 CLI의 `runtime` 경로만 수정하며 구 정션 제거 실패 시 CLI 롤백 결과를 함께 보고합니다.
- **거부 재시도(`refusalRetry`)**: `purge-community retry on|off`(기본값 `off`)로 제어하며, `retry decompose on|off`로 분해 재시도 단계를 켜고 끌 수 있습니다.
- 안정성을 우선하되 기본 추론 단계는 변경하지 않음: `purge-community thinking off`는 데스크톱 profile의 새 세션 기본값만 Off로 변경하며, `purge-community thinking max|high|low`는 해당 단계로 되돌립니다. 기존 대화는 변경하지 않으며 자동으로 설정되지 않습니다. `purge-community retry rescue on`은 별도의 opt-in 복구 스위치입니다. 첫 번째 시도에서는 사용자가 선택한 단계대로 정상적으로 추론하며, 기존 응답 거부 재시도 시에만 `off`로 전환하고 도구를 제거하여 일반 텍스트만 수신함으로써, 중간에 단계를 전환한 뒤 도구 턴에서 thinking 재생 오류가 발생하는 것을 방지합니다. 도구 이력이 포함된 요청은 변환하지 않습니다. 기본값은 꺼짐입니다. 두 기능 모두 전역 기본 강제 항목이 아니며, 세션별로 언제든지 정상 추론으로 돌아갈 수 있습니다.
  - 앞부분 최대 400자를 버퍼링해 거부 패턴을 감지하면, 1차 강화 재시도 → 2차 허구 프레임 → 3차 최소 구성 요소 순서로 제한된 횟수만 재시도합니다.
  - 동작 기록은 `purge-community audit --limit 20`의 `refusal_retry` / `refusal_retry_outcome` 항목에서 확인할 수 있습니다.
- 호스트가 실제 사용자 메시지 뒤에 연속으로 추가한 알려진 리마인더(`time-context` / `runtime-context` / `skill-catalog` / `agent-instructions`이며 전체 본문이 `<system-reminder>…</system-reminder>`인 경우)는 응답 거부 재시도의 후미로 허용됩니다. 재시도 시에는 시스템 프롬프트만 수정하며, 어떠한 사용자/리마인더 이력 메시지도 재작성, 삭제 또는 재정렬하지 않습니다. 이 형태에서는 사용자 본문을 재작성하는 seed 암(arm)을 실행하지 않고 강화, 가상 프레임워크, 분할만 수행합니다. 기타 첨부 파일, 멀티모달, 구조화 콘텐츠, 플러그인, 스킬 호출, 도구/어시스턴트 또는 알 수 없는 후미 형태는 그대로 한 번 패스스루되며, `audit.jsonl`에 `refusal_retry_skipped`를 기록합니다(사유와 고정 분류만 기록하며 본문은 기록하지 않습니다).

<a id="t-inject-body"></a>

## 10. 프롬프트 주입 및 프리셋·세션 제외

- 1.9.12는 새 v0 기본 프롬프트로 전환하면서 명시적으로 허용된 **한 번의 예외**로, 새 버전의 첫 로드·적용·패널 조회 때 기존 `prompt-inject.md` 본문을 내용·출처·수정 여부와 무관하게 현재 내장 v0 기본값으로 원자적으로 교체합니다. 정확한 옛 기본값, 한 글자라도 수정한 옛 기본값, 직접 저장한 사용자 본문, 출처를 모르는 기본값 같은 문장, `customized: true`·상태 누락·손상이 모두 포함됩니다. 이 전환은 이전 본문의 `.bak-*` 백업 사본을 만들지 않으며 기존에 이미 있던 백업을 삭제하지도 않습니다. 성공 시 `$DSH_HOME/dsh-purge/global-prompt-transition.json`에 완료 표식을 기록하므로 다음 시작부터는 자동으로 다시 덮어쓰지 않고, 그 이후의 사용자 수정·저장은 보존됩니다. 완료 표식을 지우거나 손상하면 전환이 미완료인 것으로 보아 다시 적용됩니다. 읽을 수 없는 경로는 오류로 남고 완료 표식을 쓰지 않습니다.
- 프리셋별·세션별 제외(`excludePresets`, `excludeSessions`)와 계층별 스위치(`layers`)는 패널의 **프롬프트 → 주입 및 계층 설정** 또는 `cordis.patch.yml`의 `dsh-purge` 항목에서 설정할 수 있습니다([계층별 주입 안내](granular-injection.md)).

<a id="t-interrupt"></a>

## 11. 응답 대기(`ask_user_question`) 및 끼어들기(steer)

- `ask_user_question`의 무한 대기(`-1`)는 300초로 제한하며, 명시된 시간은 그대로 존중하고 미지정 시 기본 120초를 사용합니다.
- 끼어들기(steer)와 대기열(queue) 요청은 각각의 모드와 호스트 프로토콜에 따라 처리됩니다.

<a id="t-timeout"></a>

## 12. 상태 읽기 시간 초과 (`timeout`)

`상태 읽기 실패: timeout`은 해당 조회 요청이 시간 내에 끝나지 않았다는 뜻입니다. 먼저 새로고침을 눌러 다시 확인해 보시고, 계속 반복되면 OS·DSH 버전·플러그인 버전과 오류 내용을 함께 확인해 주세요.

<a id="t-preset"></a>

## 13. 프리셋 로드 및 마이그레이션

- DSH 0.2.1부터 `tool-subagent`가 `toolFilter`를 지원하지 않으므로, `presets-plugin`이 원본을 `$DSH_HOME/dsh-purge-community/preset-migrations/`에 백업한 뒤 기존 deny 목록을 네이티브 서브 프리셋과 `agentPreset` 참조로 자동 변환합니다.
- 알 수 없는 도구나 복합 정책 충돌이 감지되면 임의로 완화하지 않고 진단을 출력합니다.

<a id="t-startup"></a>

## 14. 시작 경고 및 구문 오류

- **`Cannot find package 'dsh-purge'`**: 먼저 오류가 발생한 프로세스의 `DSH_HOME`, 프로필, 번들, 의존성 별칭을 확인하세요. 수동 `insert` 항목과 번들 진입점이 중복된 경우, 설정을 백업한 뒤 중복된 구 항목만 정리해 주세요.
- **`Missing catch or finally after try`**: 구버전 패치 #67이 남긴 리터럴 `\n`으로 인한 구문 오류입니다. 최신 버전으로 업데이트해 패치를 다시 적용하면 해당 부분만 안전하게 복구됩니다.

<a id="t-optional"></a>

## 15. 선택 패치 스위치 (컨텍스트 관리)

- #18(반복 호출 알림 비활성화)과 #19(도구 결과 축약 비활성화)는 기본 꺼짐 상태이며, 패널 **상태** 페이지의 **컨텍스트 관리** 스위치나 `purge-community patches enable 18,19`로 켜고 **적용** 후 재시작하면 반영됩니다.
- 두 옵션을 켜면 긴 도구 출력이 그대로 유지되지만 토큰 소비가 늘어날 수 있습니다.

<a id="t-integrity"></a>

## 16. 백업 무결성 및 언팩 안전성

- 비어 있거나 손상된 백업 파일로는 원본을 덮어쓰지 않으며, 오류 메시지에 백업 경로를 함께 출력합니다.
- `app.asar` 언팩 중 경로 이탈이나 링크 오류가 발생하면 전체 언팩을 중단하고 기존 설치를 그대로 보존합니다.
- 플러그인을 비활성화하거나 제거하더라도 사용자 프롬프트와 개인 설정은 삭제되지 않습니다.
