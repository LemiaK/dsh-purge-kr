# 설치, 업그레이드 및 문제 점검 가이드

현재 버전 **1.9.12**. 사용자와 설치를 돕는 Agent를 위한 문서입니다. 지원하는 설치 프로그램 환경: Linux CLI/Web; macOS Desktop; Windows 11의 PowerShell 5.1/7. 전체 Windows 호스트 패치 및 UI 검수는 설치 프로그램 테스트와 별개이므로, 설치가 통과되었다고 해서 모든 기능이 정상이라고 단정해서는 안 됩니다.

## 설치 전 확인 사항

- 먼저 DSH를 한 번 실행해 프로필 초기화를 완료하세요.
- 기본 데이터 디렉터리는 `~/.dsh`입니다. 기존 Desktop CLI 기본 프로필은 `desktop`, 독립 `@deepseek-ai/dsh` CLI 기반 새 데스크톱 셸과 CLI/Web 기본 프로필은 `web`입니다. 다른 경로를 쓰면 명시적으로 지정해 주세요.
- 설치기는 실행 중인 작업을 종료하거나 DSH를 자동으로 재시작하지 않습니다. 설치 후 편할 때 DSH를 다시 열어 주세요.
- 관리자 권한이나 전역 Node/pnpm 설치가 필요하지 않습니다.

<a id="android-profile-access"></a>

### dsh-go 모바일 로컬 엔진에서 `EACCES` 오류가 날 때

모바일 로컬 엔진은 Android가 앱에 부여한 권한으로 프로필을 읽고 씁니다. proot 터미널의 `root`나 호스트 root 권한으로 설치하면 앱이 `package.json`을 읽지 못하는 권한 충돌이 생길 수 있으므로, 앱 내 플러그인 관리 화면이나 앱 내장 터미널을 사용해 주세요.

`EACCES`가 발생하면 **앱 내장 터미널**에서 아래 읽기 전용 명령으로 프로필 권한을 점검하세요(`web`은 실제 사용 중인 프로필 이름으로 변경).

```sh
profile="${DSH_HOME:-$HOME/.dsh}/profiles/web"
ls -ldn "$profile" "$profile/package.json" "$profile/node_modules/.bin" "$profile/.plugin-manager"
if [ -r "$profile/package.json" ]; then
  echo '현재 권한으로 package.json을 읽을 수 있습니다.'
else
  echo '경로, 디렉터리 접근 권한, 파일 소유자를 확인하세요.'
fi
```

오류가 `rename` 단계에서 발생하면 상위 디렉터리의 쓰기·실행 권한도 함께 확인하세요. 앱 데이터 디렉터리 전체에 재귀적으로 권한을 바꾸지 않도록 주의하세요.

<a id="install-addresses"></a>

## DSH 설치 창 입력 주소 안내

| 목적 | DSH 입력 필드 | 입력할 값 |
| --- | --- | --- |
| "탐색"에서 플러그인 검색 | 인덱스 소스 추가 | `https://wnduddld0513.github.io/dsh-purge-global/index.json` |
| "플러그인 추가"에서 직접 설치 | 패키지 이름 또는 주소 | [최신 안정 릴리스](https://github.com/wnduddld0513/dsh-purge-global/releases/latest) Assets에서 버전이 붙은 `dsh-purge-community-<버전>.tgz` 다운로드 링크 |
| 플러그인 의존성(`yaml` 등) 다운로드 | 설치 소스 (npm registry) | 기본값 유지 (공식 npm 레지스트리 `https://registry.npmjs.org/` 또는 사용 중인 사설 레지스트리) |

**로그에 `ERR_PNPM_FETCH_404`와 함께 `github.com/…/yaml` 요청이 보인다면** pnpm이 npm 의존성을 GitHub으로 조회하고 있는 상태입니다. **플러그인 → 플러그인 추가**에서 위 TGZ 링크를 입력하고, **설치 소스**를 공식 npm 레지스트리나 사용 중인 사설 레지스트리로 변경해 다시 시도해 주세요.

## 업그레이드 후 `application: failed` 및 모듈 내보내기 누락 오류가 날 때

구버전에서 업그레이드한 직후 로그에 `failed to import`와 함께 `resolveWithinRoots` 또는 `manualApplyProfileError` 누락이 표시된다면 설치 상태와 실행 상태를 구분해 확인해 주세요. 플러그인 목록의 `installed=true`·`enabled=true`는 디스크 등록 상태를 뜻하며, 이미 실행 중인 호스트 프로세스에는 이전 모듈이 메모리에 남아 있을 수 있습니다.

1. 설치 명령이 끝날 때까지 기다리고 첫 번째 오류 메시지를 보관합니다. 다운로드·검증·쓰기 오류가 있으면 해당 오류부터 먼저 해결해 주세요.
2. 설치가 끝나면 진행 중인 작업을 저장한 뒤, 해당 Desktop 앱을 완전히 종료(또는 해당 Web 인스턴스를 중지)하고 같은 프로필로 다시 실행합니다. 웹 페이지만 새로고침해서는 백그라운드 서비스가 재시작되지 않습니다.
3. 새로 시작한 호스트 로그에서 가져오기 오류가 반복되지 않는지와 Purge 패널이 정상적으로 열리는지 확인합니다. 프로필 삭제나 의존성 디렉터리 초기화는 필요하지 않습니다.
4. 새 프로세스에서도 오류가 계속되면 호스트 버전, 업그레이드 전후 플러그인 버전, 설치 경로, 첫 번째 가져오기 오류와 파일 위치(개인 경로 마스킹)를 보관해 점검해 주세요.

## pnpm 소스 워크스페이스 Web 업그레이드 및 롤백

소스 워크스페이스에서 실행 중이라면 패키지 `@deepseek-ai/dsh`의 `package.json`에 선언된 `bin.dsh`를 진입점으로 사용합니다.

이전 버전 패널에서 CLI를 찾지 못한다는 오류가 나오면 **같은 워크스페이스 루트**에서 공식 CLI로 SHA256 검증을 마친 TGZ를 직접 설치할 수 있습니다.

```sh
node ./apps/cli/lib/bin.js plugin --profile web add ./dsh-purge-community.tgz
```

설치 후 서비스를 재시작하면 패널 업그레이드와 롤백이 정상 동작합니다.

## 데스크톱 레이아웃 및 업데이트 미러

- Windows에서는 `DSH Desktop.exe`와 기존 `DeepSeek Harness.exe` 모두 지원하며, 설치본이 여러 개이면 `-DshExe`로 명시합니다. 사용자 지정 프로필은 `-Profile` / `--profile`로 지정하세요.
- `sealed_host: true`는 `app.asar` 안에 패키징된 공식 호스트를 인식했다는 뜻이며, **적용**을 누른 뒤 DSH를 완전 종료하면 언팩 디렉터리로 전환됩니다.
- **업데이트 채널**에서 선택 사항으로 HTTPS 미러(예: `https://gh-proxy.org/`)를 설정할 수 있습니다. 미러는 릴리스 조회와 패키지 다운로드에만 사용되며 GitHub 토큰은 전송되지 않습니다. 무결성 검증(SHA256)은 항상 공식 GitHub API/SHA256SUMS를 통해 확인합니다.

## 공식 설치 방식 vs 커뮤니티 설치기

- **DSH 공식 방식**: 플러그인 UI 또는 `dsh plugin --profile <프로필> add <패키지 URL>`. 최초 설치에 간편합니다.
- **커뮤니티 설치기**: 이 저장소의 `scripts/install.sh` / `scripts/install.ps1`. 공식 CLI 위에 SHA256 검증, 사전 백업, 기존 `dsh-purge`·독립 패널 마이그레이션, 실패 복구 기능을 제공합니다.
- 이미 기존 `dsh-purge`나 독립 패널을 사용 중이라면 먼저 제거하지 말고 커뮤니티 설치기로 바로 마이그레이션하세요.

참고: [DSH CLI 및 번들 문서](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/develop/basic/publish.zh.md), [플러그인 마켓 안내](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/plugin-market.zh.md).

## 플랫폼별 실행 옵션

복사해 바로 실행할 수 있는 설치 명령은 [README 설치 안내](../README.md#installation)에 정리되어 있습니다.

- **macOS**: 기본 경로는 `/Applications/DeepSeek Harness.app`입니다. 경로가 다르면 `DSH_APP`, `DSH_HOME`, `--profile=<이름>`을 지정하세요. 특정 버전을 고정하려면 `--version=<버전>`을 추가합니다.
- **Windows**: `-DshExe`, `-DshHome`, `-Profile`, `-Version` 옵션을 지원합니다.
- **`--dry-run` / `-DryRun`**: 프로필·CLI 위치 확인, 릴리스 다운로드, SHA256 검증까지만 수행하고 실제 설치는 진행하지 않습니다. 확인 후 해당 옵션을 빼고 실행하세요.

### Linux CLI / Web

기본으로 PATH의 `node` / `dsh`와 `web` 프로필을 사용하며, 필요 시 `DSH_NODE`, `PURGE_DSH_CLI`, `DSH_HOME`, `--profile=<이름>`(Linux 데스크톱은 `DSH_APP`)을 지정할 수 있습니다.

로컬에서 빌드한 패키지를 설치할 때는 `--archive=/절대경로/패키지.tgz --sha256=<해시>` 옵션을 사용하세요. 시스템 npm 디렉터리가 읽기 전용인 경우, 설치기가 사용자 디렉터리로 사본을 만든 뒤 마이그레이션 성공 시 `~/.local/bin/dsh`로 전환합니다.

## 설치기 동작 요약

1. 이 저장소의 안정 GitHub Release에서만 패키지를 다운로드하며 SHA256을 검증합니다.
2. 마이그레이션 전 스냅샷을 생성하고, 패키지를 영구 디렉터리에 보관한 뒤 공식 DSH CLI로 설치합니다.
3. 설치기 자체는 기존 프롬프트, 규칙, 다른 플러그인 설정을 바꾸지 않습니다. 다만 1.9.12를 처음 로드할 때는 이번 한 번의 명시적 예외로 기존 프롬프트를 v0 기본값으로 교체하며, 이 전환은 이전 본문의 `.bak-*` 사본을 만들지 않습니다.
4. Windows 언팩 환경에서는 데스크톱 CLI의 `runtime` 경로를 검증·수정하고 동일 설치본을 가리키는 구 `app/runtime` 정션을 제거합니다. macOS와 Linux는 기존대로 상대 링크를 사용합니다. 그 외 대상이나 불완전한 실제 디렉터리가 있으면 충돌로 보고 중단합니다.
5. 설치 후 호스트 패치 적용과 DSH 재시작은 사용자가 직접 진행합니다.

## Issue #7: 공개 미러 패키지 버전 누락

로그에 `ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION`과 함께 `@dsh-ops/bash-win32-x64@<버전> ... version not present in registry manifest`가 표시되는 경우입니다.

커뮤니티 설치기는 현재 프로필이 `https://registry.npmmirror.com/`을 사용 중이고 공식 npm 메타데이터가 유효할 때, 해당 `@dsh-ops` 스코프에 한해 공식 레지스트리(`https://registry.npmjs.org/`)로 1회 자동 재시도합니다. 마켓 UI 최초 설치 단계에서 발생했다면 설치 창의 **설치 소스**를 공식 npm 레지스트리로 바꾸거나 커뮤니티 설치기를 사용해 주세요.

## 시작 경고: `Cannot find package 'dsh-purge'`

이 경고는 패키지 이름만으로 중복 설치를 단정하기 어렵습니다. 아래 순서로 확인하세요.

1. 오류가 발생한 프로세스의 `DSH_HOME`, 프로필, 번들, 의존성 별칭을 확인합니다.
2. 수정 전 프로필의 `cordis.patch.yml`, `package.json`, 잠금 파일을 백업합니다.
3. 번들이 이미 제공하는 진입점을 수동 `insert`로 중복 등록한 경우에만 해당 중복 항목을 정리합니다. 기존 `config`(프롬프트 및 모든 사용자 설정)는 아래 구조처럼 같은 `id`의 설정 오버라이드로 옮겨 보존합니다.

```yaml
- id: dsh-purge
  config:
    autoUpdateOnStart: false
```

4. `insert` 블록 안의 다른 플러그인이나 `dsh-purge-redteam*` 번들 진입점은 건드리지 마세요. 자세한 설정 병합 방법은 [유지보수 안내](maintenance-issue-53.md)를 참고하세요.

## 실패 시 백업 및 롤백

- 문제가 발생하면 실패 단계, DSH/플러그인 버전, 프로필, `backup_id`, 오류 로그(민감 정보 제외)를 확인하세요.
- `purge-community backup`으로 수동 백업을 만들고, `purge-community rollback <id>`로 플러그인 코드와 진입점을 복원할 수 있습니다. 롤백 시 현재 프롬프트·규칙·다른 플러그인 설정은 그대로 유지됩니다.

<a id="cli-rollback"></a>
## CLI 롤백 및 명령 실행 방법

롤백은 업그레이드·마이그레이션 시점의 이전 플러그인 버전으로 복원하는 기능입니다(플러그인 제거와 다름).

패널을 열 수 있으면 **Purge → 상태 → 로컬 백업**에서 롤백하는 것이 가장 간편합니다. 패널이 열리지 않으면 아래 방법으로 현재 프로필에 설치된 CLI를 실행하세요.

### CLI / Web (macOS · Linux)

```sh
export DSH_HOME="${DSH_HOME:-$HOME/.dsh}"
export DSH_PROFILE="${DSH_PROFILE:-web}"
export PURGE_DSH_CLI="$(command -v dsh)"
node "$DSH_HOME/profiles/$DSH_PROFILE/node_modules/dsh-purge-community/bin/community.js" status
```

출력된 `backups` 목록에서 복원할 `id`를 확인한 뒤, 마지막 `status`를 `rollback "<백업 ID>"`로 바꿔 실행하세요.

### macOS Desktop

```sh
export DSH_APP="${DSH_APP:-/Applications/DeepSeek Harness.app}"
export DSH_HOME="${DSH_HOME:-$HOME/.dsh}"
export DSH_PROFILE="${DSH_PROFILE:-desktop}"
ELECTRON_RUN_AS_NODE=1 "$DSH_APP/Contents/MacOS/DeepSeek Harness" "$DSH_HOME/profiles/$DSH_PROFILE/node_modules/dsh-purge-community/bin/community.js" status
```

`status`를 `rollback "<백업 ID>"`로 바꿔 실행하면 Electron의 Node 모드로 안전하게 롤백됩니다. 기존 설치가 손상된 경우 검증된 릴리스 패키지를 임시 폴더에 풀어 그 안의 `bin/community.js`로 실행하세요.

### Windows Desktop (PowerShell)

```powershell
$DshExe = Read-Host '현재 DSH exe 전체 경로를 입력하세요 (따옴표 제외)'
if (-not (Test-Path -LiteralPath $DshExe -PathType Leaf)) { throw 'DSH exe를 찾을 수 없습니다.' }
$env:DSH_HOME = if ($env:DSH_HOME) { $env:DSH_HOME } else { Join-Path $env:USERPROFILE '.dsh' }
$env:DSH_PROFILE = if ($env:DSH_PROFILE) { $env:DSH_PROFILE } else { 'desktop' }
$PurgeCli = Join-Path $env:DSH_HOME "profiles\$env:DSH_PROFILE\node_modules\dsh-purge-community\bin\community.js"
if (-not (Test-Path -LiteralPath $PurgeCli)) { throw '현재 프로필에서 community.js를 찾을 수 없습니다.' }
$PurgeLog = Join-Path $env:TEMP ('purge-status-' + [guid]::NewGuid().ToString('N'))
$PreviousElectronMode = $env:ELECTRON_RUN_AS_NODE
try {
    $env:ELECTRON_RUN_AS_NODE = '1'
    $p = Start-Process -FilePath $DshExe -ArgumentList @(('"' + $PurgeCli + '"'), 'status') -Wait -PassThru -NoNewWindow -RedirectStandardOutput "$PurgeLog.out" -RedirectStandardError "$PurgeLog.err"
    Get-Content -LiteralPath "$PurgeLog.out", "$PurgeLog.err" -Encoding UTF8
    if ($p.ExitCode -ne 0) { throw "유지보수 명령 실패: $($p.ExitCode)" }
} finally { $env:ELECTRON_RUN_AS_NODE = $PreviousElectronMode }
```

출력에서 백업 ID를 확인한 뒤 `-ArgumentList`의 `'status'`를 `'rollback', '<백업 ID>'`로 바꿔 실행하세요.

## 네트워크·다운로드 진단 참고

- **느린 네트워크 타임아웃**: `PURGE_DOWNLOAD_TIMEOUT_MS` 환경 변수로 아카이브 다운로드 제한 시간을 조정할 수 있습니다(기본 180,000ms, 범위 30,000~900,000ms).
- **다운로드 실패 진단(#52)**: 설치기는 `[download] stage=archive host=github.com transport=fetch attempt=1/3 code=…` 형식으로 실패 단계와 오류 코드를 출력하며, 최대 2회 fetch 재시도 후 시스템 `curl`로 1회 폴백합니다([상세 안내](maintenance-issue-52.md)).

<a id="isolated-acceptance"></a>
## 개발자용 격리 검수 명령

```sh
node --test test/install-registry.test.mjs test/bootstrap-install.test.mjs
node scripts/check-install-instructions-runtime.mjs "$TEST_RUNTIME" "$TEST_DSH_CLI" "$LEGACY_TGZ" "$RELEASE_TGZ" "$TEST_FIXTURE_ROOT"
```

위 스크립트는 실제 사용자 설치본을 건드리지 않는 격리 테스트 환경 전용 검수 도구입니다([PR #78 검수 기록](pr78-runtime-integrity.md)).

### 앱 위치 지정 경계(PR #78)

`DSH_APP` / `DSH_EXE`로 지정한 경로가 유효하지 않으면 다른 앱으로 임의 전환하지 않고 중단합니다. 자동 탐색 시 후보가 여러 개면 사용자가 직접 대상을 지정해야 합니다. 아키텍처별 런타임은 현재 프로세스의 `process.arch` 기준으로 선택하며, Windows 언팩 CLI는 같은 설치본 아래 `resources/runtime`(또는 해당 아키텍처 하위 디렉터리)을 직접 사용합니다.

<a id="windows-same-path-upgrade"></a>
### Windows 동일 경로 업그레이드 (#413)

**먼저 마이그레이션한 뒤 DSH를 업그레이드해 주세요.** 구버전 Purge가 설치된 Windows 언팩 데스크톱 환경에서는 먼저 최신 Purge(1.7.33 이상)로 업데이트한 뒤 **적용**을 한 번 실행해 상태 페이지에 구 정션 경고나 마이그레이션 오류가 없는지 확인하고, 안내에 따라 완전히 종료해 주세요. 플러그인 파일만 교체해서는 기존 `app/runtime` 정션이 자동으로 제거되지 않으므로, 공식 설치기로 덮어쓰기 전에 반드시 확인해야 합니다.

구버전의 절대 경로 디렉터리 정션이 남아 있으면 공식 설치기가 이전 디렉터리를 옮긴 뒤에도 새 `runtime` 디렉터리를 가리켜 새 `runtime`이 비워질 수 있습니다. 정션 대상이 비정상이거나 디렉터리가 불완전하거나 CLI를 식별할 수 없는 경우 업그레이드를 보류하고 오류 경로와 버전을 확인해 주세요. 정션을 재귀 삭제하지 마세요. 이미 비워진 `runtime`은 동일 버전·동일 아키텍처의 공식 서명 설치기로 복구해야 합니다.

[#280](https://github.com/kingcharleslzy-ai/dsh-purge/issues/280)과 [#345](https://github.com/kingcharleslzy-ai/dsh-purge/issues/345)에서는 0.2.1-rc.2 → 0.2.2-rc.5 경로를 추가로 검증했습니다. 구버전 Purge가 만든 절대 경로 정션은 타임스탬프가 붙은 백업 디렉터리에만 남아 있어도 새 버전 pnpm이 먼저 보였다가 이어서 지워질 수 있습니다. 검사 대상 디렉터리에는 `app.dshpurge-prev-<밀리초 타임스탬프>`와 `app.dshpurge-failed-<밀리초 타임스탬프>`가 포함됩니다. 마이그레이션은 이 설치본의 `runtime`을 가리키는 것으로 확인된 구 정션만 해제하며 백업 디렉터리와 나머지 파일은 보존합니다. 설치 프로그램이 반환된 뒤에도 Node와 pnpm 진입점을 확인합니다.

이미 빈 디렉터리가 생겼다면 지원되는 Windows x64 버전에서 「Purge → 상태」로 런타임 복구를 실행한 뒤 「적용」을 눌러 주세요. 플러그인조차 설치할 수 없다면 먼저 구 정션을 확인한 다음 동일 버전·동일 아키텍처의 공식 서명 설치기로 복구해 주세요. 사용자 캐시에 이전 버전의 파일이 남아 있을 수 있으므로 설치 디렉터리에 연결하지 마세요.

**데스크톱 업데이트를 시작하기 전에 DSH를 완전히 종료했다가 다시 시작해 주세요(#418).** 이번 기동 중에 구버전 설치기 인계 모듈이 이미 로드되었다면, 플러그인을 핫 업데이트해도 해당 프로세스는 계속 구버전 코드를 사용합니다.

**업그레이드 전에 `runtime` 내부의 정션도 확인해 주세요.** `app/runtime` 정션이 없더라도 구 설치 디렉터리의 `runtime/primary-runtime`, `dependencies/node`, `dependencies/pnpm` 등이 사용자 캐시를 가리킬 수 있습니다. Purge는 Windows 공식 업데이터로 인계하기 전에 설치 디렉터리, 언팩 디렉터리와 그 백업, `app.asar.unpacked`, `app.dshpurge-next*` 임시 디렉터리의 `runtime` 트리를 점검합니다. 마지막 두 디렉터리는 검사만 하고 정션을 자동으로 해제하지 않습니다. 내부 링크, 알 수 없는 대상, 읽기 실패를 발견하면 현장을 보존하고 인계를 중단합니다. 오류 경로와 버전을 기록하고 정션 대상을 확인해 주세요. 재귀 삭제하거나 덮어쓰기 설치하지 마세요. 설치기를 직접 실행하면 이 검사를 거치지 않습니다.

pnpm이 없을 때는 해제할 구 정션이 모두 이 설치본 안의 검증된 빈 실제 디렉터리(`resources/runtime` 또는 현재 아키텍처 하위 디렉터리)를 가리킬 때만 인계가 정션을 해제합니다. 도중에 실패하면 안내에 따라 남은 경로를 확인하고, 점유나 권한 문제를 해결한 뒤 다시 시도해 주세요. 이미 해제한 정션을 다시 만들 필요는 없습니다. 이 단계는 CLI를 다시 쓰거나 캐시를 재구축하지 않습니다. 사용 가능한 업데이트가 없으면 구 정션이 안전하게 해제된 것을 먼저 확인한 뒤, 해당 버전·아키텍처의 공식 서명 설치기로 런타임을 복구해 주세요.

발행 TGZ에는 Windows 빌드 작업이 만든 `lib/official-installer.exe`와 그에 맞는 SHA256 매니페스트가 반드시 들어 있어야 합니다. 도우미는 .NET Framework와 Windows PowerShell 5.1의 시스템 명령으로 서명을 검증하고 설치 완료를 기다리며, PowerShell 스크립트 파일을 로드하지 않고 실행 정책도 변경하지 않습니다.

`lib/official-installer.source` 표식이 남아 있는 미빌드 Git 작업 트리나 소스 ZIP에서만, 매니페스트 요약이 `null`이고 EXE가 없을 때 기존 스크립트 도우미를 쓸 수 있습니다. 이 경우 `Restricted` 환경에서는 인계가 되지 않을 수 있습니다. `npm pack`은 이 표식을 제외합니다. 수동으로 발행할 때는 Windows에서 `node scripts/build-official-installer.mjs`를 먼저 실행한 뒤 `npm pack --ignore-scripts`와 `node scripts/smoke.mjs --release`로 최종 TGZ를 검증해 주세요. 개발용 일반 smoke는 미빌드 패키지를 허용하므로 발행 검증을 대신하지 못합니다.

매니페스트나 도우미가 누락되었거나 다이제스트가 일치하지 않거나 Windows 앱 제어가 실행을 차단하면 인계가 중단됩니다. 배포 패키지의 무결성과 보안 소프트웨어 기록을 확인하시고, 필요하면 [기존 경로 업그레이드 안내](#windows-same-path-upgrade)에 따라 이전 연결을 확인한 뒤 해당하는 공식 서명 설치기나 관리자가 승인한 방식으로 업데이트해 주세요.

### 옛 프로필의 유동 다운로드 주소가 다른 플러그인 설치를 막는 경우(#164)

다른 플러그인을 설치할 때 pnpm이 Purge의 `releases/latest/download` URL 때문에 실패하는 경우, 최신 릴리스 패키지를 받아 SHA256을 확인한 뒤 `node package/bin/community.js migrate <검증된 로컬 tgz 경로>`를 실행하세요. 프로필의 유동 주소를 영구 로컬 아카이브 경로로 교체하며 기존 설정과 비활성화 상태를 유지합니다.
