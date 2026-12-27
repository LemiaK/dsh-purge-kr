# 유지보수, 마이그레이션 및 복구 가이드

현재 버전 **1.9.12**입니다. 패키지 이름은 `dsh-purge-community`이며, 출처는 이 저장소의 공식 GitHub Releases뿐입니다. 내부 Cordis ID `dsh-purge`, HTTP `/dsh-purge/*` 및 사용자 데이터 디렉터리는 그대로 유지됩니다. 주요 설치 절차와 미러 장애 해결 결정 트리는 모두 [설치 가이드](INSTALLATION.md)를 참고해 주세요. [AGENTS.md](../AGENTS.md)는 Agent 작업 설명서입니다.

## 운영 원칙

- **검증된 호스트**: 검증된 호스트 대상은 [호환성 매트릭스](compatibility.md)를 기준으로 하며, Desktop 0.3.0-rc.5 안정 버전과 0.4.0-alpha.1 미리 보기 버전을 포함합니다. 이후 0.3 버전은 구성 요소 이름, 짝을 이루는 버전, 실제 구현을 모두 확인한 경우에만 레이아웃 탐침에 포함하며 근거가 맞지 않으면 쓰기를 중단합니다. 그 외 버전은 `미검증 버전`으로 표시되며 구성 요소 버전이 일치하지 않으면 보고만 합니다. 호환 상태가 “모든 패치가 적용됨”을 보장하는 것은 아니므로 `selfcheck`/`diagnose`로 항목별로 확인하세요. 설치 프로그램이 Windows 진입점을 지원한다고 해서 전체 Windows 패치/UI가 검증 완료된 것은 아닙니다.
- **단계 분리**: 설치/업데이트, 호스트 패치 적용, DSH 재시작은 각각 독립된 단계로 동작합니다. 업데이트 확인(기본 켜짐)과 자동 설치(기본 꺼짐)도 별도로 설정할 수 있습니다.

## 스냅샷 및 백업 구조

- 저장 위치: `$DSH_HOME/dsh-purge-community/backups/<id>/manifest.json` (대용량 파일 중복 제거는 `objects/`)
- 보존 정책: 최근 5개 + 하루 1개씩 최대 7일, 총 200MB 상한 (현재 작업 스냅샷은 보호)
- 포함 항목: 설치된 Purge 패키지, 프로필의 `package.json` / `cordis.patch.yml` / `pnpm-lock.yaml`, Purge 상태, `prompt-inject.md`, 규칙 파일
- 프로필에 사설 연결 정보가 포함될 수 있으므로 백업 파일 전체를 공개적으로 공유하지 마세요.
- 1.9.12의 v0 프롬프트 전환은 이번 한 번의 예외이며 이전 본문의 `.bak-*` 사본을 만들지 않습니다. 이는 일반 설치·롤백 스냅샷 정책과 별개이고, 이미 존재하는 스냅샷을 삭제하지 않습니다. 완료 표식은 `$DSH_HOME/dsh-purge/global-prompt-transition.json`입니다.

## 실패 복구 및 롤백

다운로드나 검증 단계에서 실패하면 마이그레이션을 시작하지 않고 중단합니다. 마이그레이션에 진입하면 먼저 스냅샷을 만들고 패키지를 영구 디렉터리에 보관한 뒤 설치를 진행합니다.

롤백은 스냅샷 무결성을 검증하고 현재 상태를 백업한 뒤, 플러그인 코드와 활성화 진입점만 되돌리며 현재 프롬프트·규칙·다른 플러그인 설정은 그대로 유지합니다.

```sh
purge-community backup
purge-community rollback <backup-id>

# 플러그인이 로드되지 않을 때는 검증된 릴리스 패키지의 CLI를 직접 실행:
# PURGE_DSH_CLI / DSH_HOME / DSH_PROFILE 설정 후 실행
node package/bin/community.js rollback <backup-id>
```

Web/Headless 환경의 인스턴스 판별 규칙은 [Web 유지보수 안내](WEB-MAINTENANCE.md)를 참고하세요.

## Windows `app.asar` 패키지 교체 및 수동 복구 (issue #10)

밀봉된 Windows 데스크톱 앱에서 **적용**을 누르면 교체 도우미가 실행되어 DSH 프로세스가 완전히 종료될 때까지 대기합니다. 시스템 트레이에서 DSH를 종료하면 도우미가 원본 `app.asar`를 백업하고 SHA256을 검증한 뒤 언팩 디렉터리로 전환합니다.

- 진행 상태와 로그는 `resources/app.asar.purge-handoff.json`과 `.json.log`(실행 오류 시 `.json.broker.log`, `.json.launch.log`)에서 확인할 수 있습니다.
- 도우미가 끝내 완료되지 않는다면:
  1. 시스템 트레이에서 DSH를 완전히 종료하고 작업 관리자에 해당 설치 경로의 DSH 프로세스가 남아 있지 않은지 확인합니다.
  2. `resources/app/package.json`과 패치된 파일이 정상이라면 `resources/app.asar`를 타임스탬프 `.bak` 이름으로 변경해 보관한 뒤 DSH를 다시 실행합니다.
- **원본 `app.asar`로 복원하기**: DSH를 완전히 종료하고 상태 파일의 `backup` 경로와 `archive_sha256`을 `Get-FileHash -Algorithm SHA256`으로 대조한 뒤, 해당 백업을 `resources/app.asar`로 복사하고 실행하세요. 이 작업은 프롬프트나 프로필 설정을 건드리지 않습니다.

## 주요 유지보수 이력 참고

- **네이티브 설정 및 #42 마이그레이션**: 호스트가 네이티브 설정 편집 인터페이스를 지원하면 우선 사용하며, 구버전 호스트에서는 호환 경로로 폴백합니다.
- **언팩 후 Windows `app/runtime` 링크 복구**: 상대 경로 Junction 대신 절대 경로를 사용해 `pnpm.mjs` 누락 오류를 방지합니다.
- **프리셋 `toolFilter` 자동 마이그레이션**: DSH 0.2.1+에서 `tool-subagent`의 구 `toolFilter` deny 목록을 `$DSH_HOME/dsh-purge-community/preset-migrations/`에 백업한 뒤 네이티브 서브 프리셋과 `agentPreset` 참조로 자동 변환합니다.
- **실행 권한 보존 (#20)**: 파일 교체 시 기존 `rwx` 권한(`0600`/`0755` 등)을 그대로 유지합니다.
- **업데이트 네트워크 및 Windows 자격 증명 보호 (#122)**: 프록시·미러·토큰 설정은 플러그인 업데이트 요청에만 적용되며, Windows에서는 자격 증명 파일의 ACL을 안전하게 제한합니다([상세 안내](update-channel-122.md)).
- **느린 네트워크 및 다운로드 폴백 (#44~#47, #52)**: `PURGE_DOWNLOAD_TIMEOUT_MS`(기본 180,000ms)와 fetch 재시도 + 시스템 `curl` 폴백을 지원합니다([다운로드 진단](maintenance-issue-52.md)).

### 요청에서 도구 목록을 생략할 때의 호환 동작

기본적으로는 도구 목록을 선언하지 않은 이전 호스트에서 반환한 도구 호출을 유지합니다. 사용 중인 어댑터에서 도구 목록을 생략하면 도구가 없다는 의미임을 확인한 경우에만 `$DSH_HOME/dsh-purge/continue-retry.json`에 불리언 값 `"strictOmittedTools": true`를 설정하고, 파일의 다른 설정은 그대로 유지해야 합니다. 다음에 플러그인을 로드할 때부터 적용되며, 세션 ID가 있는 요청에만 영향을 줍니다. 요청과 요청 헤더 모두 도구 목록을 제공하지 않으면 플러그인이 도구 호출 블록을 걸러내고 본문과 사용량은 보존합니다. 남은 응답이 비어 있으면 `EMPTY_RESPONSE`를 보고합니다. 명시적으로 전달된 빈 목록은 항상 도구가 없음을 뜻하며, 비어 있지 않은 목록에서는 항상 도구 호출을 허용합니다.

## 릴리스 점검

업스트림 변경 반영 및 포크 버전 규칙은 [업스트림 동기화 가이드](UPSTREAM-SYNC.md)와 `node scripts/upstream-delta.mjs`를 참고하세요.

```sh
npm run check:docs     # package.json · release-notes · README · 문서 버전 동기화 확인
npm run check:client   # 패널 번들과 소스 일치 확인
npm test               # 전체 단위·계약 테스트
```
