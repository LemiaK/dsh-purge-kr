[English](README.md) · [한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

> [!NOTE]
> 이 저장소는 **dsh-purge Community**([kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge))의 다국어 번역 포크입니다.

<div align="center">

# dsh-purge Global

**AI 어시스턴트가 여러분의 학습과 실습 작업에 계속 집중할 수 있도록 돕습니다.**

DeepSeek Harness를 위한 셀프 호스팅 애드온: 프롬프트 및 설정 관리 · 73개의 호스트 패치 · 계층형 상태 점검

[![Release](https://img.shields.io/github/v/release/wnduddld0513/dsh-purge-global?label=release)](https://github.com/wnduddld0513/dsh-purge-global/releases)
[![GitHub Stars](https://img.shields.io/github/stars/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Stars)](https://github.com/wnduddld0513/dsh-purge-global/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Forks)](https://github.com/wnduddld0513/dsh-purge-global/forks)

현재 버전 **1.9.12** · 지원 버전 **DSH Desktop 0.4.0-rc.1 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5** · [호환성](docs/compatibility.md)

## 주요 업데이트 · Purge Community가 이제 dsh-go를 지원합니다

**Android 휴대전화에서 DSH 엔진을 사용하거나 SSH를 통해 DSH Web을 실행 중인 컴퓨터에 연결하세요.**

[dsh-go 설정하기](#dsh-go) · [테스트된 버전 및 제한 사항](docs/compatibility.md#dsh-go)

**1.9.12의 새로운 기능** · 새 v0 기본 프롬프트로의 전환에 따른 일회성 예외로, 새 버전을 처음 로드할 때 기존의 모든 프롬프트를 이전 본문 백업 없이 v0 기본값으로 교체합니다. 수정된 옛 기본값, 직접 저장한 사용자 본문, 출처를 모르는 기본값 같은 문장도 포함됩니다. 완료 표식이 기록되므로 두 번째 자동 교체는 일어나지 않고, 그 이후의 사용자 수정은 보존됩니다. Neon 패널과 1.9.11의 선택적 Cordis peer·pnpm 저장소 이전 보호도 포함됩니다. [릴리스 노트](docs/releases/1.9.12.md) · [다운로드](https://github.com/wnduddld0513/dsh-purge-global/releases/latest)

**원본 프로젝트 및 작성자:** [小杨 / YuJunZhiXue의 dsh-purge](https://github.com/YuJunZhiXue/dsh-purge)로부터 독립적으로 유지보수됩니다. 원본 저장소는 다시 이용할 수 있습니다. 원본 저작자 표시, 저작권 및 MIT 라이선스는 그대로 유지되며, 이 커뮤니티 배포판은 공식 업스트림 릴리스가 아닙니다.

[에이전트로 또는 직접 설치하기](#installation)

[HTTP 패널 인증 및 호환성](docs/http-owner-admission.md)

</div>

---

## 개요

dsh-purge Community는 전적으로 여러분의 로컬 머신에서 실행되며, 일상적인 사용에서 가장 많은 집중력을 소모하는 부분을 한곳에 모았습니다:

- **상태 확인** — 설치, 패치, 프롬프트 주입이 실제로 준비되었는지 확인합니다;
- **불필요한 왕복 감소** — 반복되는 확인 및 중단을 하나의 설정으로 통합합니다;
- **언제든 되돌리기 가능** — 적용, 롤백, 토글은 먼저 스냅샷을 생성한 뒤 기록됩니다;
- **간편한 실험** — 프롬프트, 규칙, 프리셋을 한곳에서 관리하며 모두 실행 취소할 수 있습니다.

목표는 단순합니다. 어시스턴트가 매 단계마다 멈추어 묻지 않고, 여러분의 학습과 실습 실험을 일관되게 지원하도록 만드는 것입니다.

에이전트가 작업을 계속 진행할 수 있도록 상호작용 마찰을 줄여줍니다. 모델 자체를 변경하지 않으며, 여러분이 하려는 작업의 내용도 바꾸지 않습니다.

## 원칙

| 원칙 | 의미 |
| --- | --- |
| 로컬 우선 | 모든 작업은 로컬에서 실행됩니다. 클라우드 계정 변경이나 프롬프트·설정 업로드가 없습니다 |
| 관찰 가능 | 모든 작업은 "적용되었을 것"이라는 추정이 아니라 상태와 근거를 보고합니다 |
| 되돌리기 가능 | 적용, 설치, 롤백 전에 매니페스트가 포함된 스냅샷을 생성합니다 |
| 대신 결정하지 않음 | 마찰만 제거할 뿐이며, 무엇을 변경하고 활성화할지는 여러분이 선택합니다 |

## 범위

로컬 학습, 개인 프로젝트, 자동화 실험 및 유지보수 작업에 적합합니다. 직접 소유하거나 작업 권한이 있는 머신에서 사용하며, 타인의 시스템에 접근하기 전에는 반드시 허가를 받으세요.

## 설치

### 방법 1: 최신 릴리스 TGZ에서 직접 설치 (권장)

DSH Desktop에서 **플러그인 → 플러그인 추가 → 패키지 이름 또는 주소**를 열고 다음을 입력하세요:

```text
https://github.com/wnduddld0513/dsh-purge-global/releases/latest/download/dsh-purge-community.tgz
```

DSH CLI에서는 같은 URL을 `add`에 전달합니다:

```sh
dsh plugin --profile <profile> add https://github.com/wnduddld0513/dsh-purge-global/releases/latest/download/dsh-purge-community.tgz
```

`<profile>`은 데스크톱 앱의 경우 `desktop`, CLI/Web의 경우 `web`으로 바꾸세요 (Desktop UI를 통해 설치하면 현재 활성 프로필에 직접 설치됩니다).

이 URL은 GitHub 저장소 소스가 아니라 포크의 최신 릴리스 에셋을 가리킵니다. 릴리스 패키지에는 Windows용 `official-installer.exe`와 SHA-256 매니페스트가 포함되어 있으므로 필수 헬퍼가 누락되지 않습니다. 설치 후 DSH를 완전히 다시 시작하고 Purge 패널을 열어 **적용**을 누른 다음, DSH를 한 번 더 다시 시작하세요.

> **참고:** 특정 버전을 고정하려면 아래의 방법 3을 사용하세요. 일반 설치 시 Git 저장소 URL(`https://github.com/wnduddld0513/dsh-purge-global.git` 또는 `github:wnduddld0513/dsh-purge-global`)을 직접 설치하지 마세요. 헬퍼와 소스 마커가 누락되어 공식 업데이트 전달이나 `app.asar` 교체가 실패할 수 있습니다.

> **참고:** 이전 `dsh-purge` 또는 독립형 패널이 이미 설치되어 있다면 먼저 제거하지 마세요. 설정을 보존하려면 나중에 필요에 따라 커뮤니티 설치 프로그램(docs/INSTALLATION.md 참고)으로 제자리 마이그레이션을 진행하세요.

### 방법 2: DSH 공식 UI (최초 설치)

1. DSH를 한 번 실행하여 초기화합니다.
2. **플러그인 → 실험적 플러그인 → 더 보기**를 열고 **사용자 정의 플러그인 마켓**을 활성화합니다.
3. **찾아보기 → 인덱스 소스 추가**로 이동하여 다음을 추가합니다:
   `https://wnduddld0513.github.io/dsh-purge-kr/index.json`
4. `dsh-purge-community`(소스: `wnduddld0513/dsh-purge-global`)를 선택하여 설치합니다.

> **참고:** npm 레지스트리는 기본 설정으로 유지하세요. `GET https://github.com/.../yaml`에서 404 오류가 반환되면 **플러그인 → 플러그인 추가 → 설치 소스**에서 공식 npm 레지스트리 또는 비공개 레지스트리를 선택하고 다시 시도하세요. 자세한 내용은 [설치 주소 예시](docs/INSTALLATION.md#install-addresses)를 참고하세요.

### 방법 3: 특정 버전 TGZ 고정 설치 (DSH 공식 CLI)

DSH CLI로 특정 릴리스 버전(예: `v1.9.9`)을 고정하여 설치하려면 버전을 지정한 릴리스 URL로 `dsh plugin --profile <profile> add`를 실행하세요:

```sh
dsh plugin --profile <profile> add https://github.com/wnduddld0513/dsh-purge-global/releases/download/v1.9.9/dsh-purge-community-1.9.9.tgz
```

사용 중인 프로필에 맞게 `<profile>`을 설정하세요(데스크톱 앱은 `desktop`, CLI/Web은 `web`). 이 프로젝트는 GitHub 릴리스로 배포되므로 `dsh-purge`나 `dsh-purge-community` 같은 패키지 이름만 쓰지 말고 TGZ URL을 사용하세요. SHA256 검증, 자동 백업 및 마이그레이션에는 커뮤니티 설치 프로그램(docs/INSTALLATION.md 참고)을 사용하세요.

## 패널

사이드바 또는 플러그인 설정에서 Purge를 여세요. 상태 페이지에는 현재 호스트, 설치 및 로드된 버전, 프리셋 범위가 표시됩니다. 작업 시간이 초과되면 다시 시도하기 전에 새로 고침하세요. 복원 및 제거는 **고급 작업**에서, 업데이트 환경설정 및 복구는 **업데이트 및 백업**에서 확인할 수 있습니다.

1.8.11부터 다음 제어 기능을 사용할 수 있습니다. 사용하기 전에 편집 내용을 저장하세요.

- **복원**은 호스트 패치를 롤백하고 플러그인은 활성 상태로 둡니다.
- **완전 비활성화**는 호스트 패치를 복원하고 현재 프로필에서 Purge를 일시 중지합니다. 설정 페이지, 프롬프트, 환경설정, 규칙, 프리셋, 스킬 및 훈련 데이터는 재사용할 수 있도록 그대로 유지됩니다. 호스트 설치를 공유하는 프로필들은 패치된 파일도 공유합니다.
- 일시 중지된 패널에서 **적용**을 누르면 저장된 설정으로 Purge가 다시 활성화됩니다. 이전에 비활성화한 옵션은 꺼진 상태로 유지됩니다.

각 작업 후에는 영향을 받는 DSH 프로세스를 다시 시작하세요. 부분 복원이 발생하면 실패한 파일이 보고됩니다. 오류를 해결한 뒤 다시 시도하세요. 일시 중지가 중단되면 자동 패치는 꺼진 상태로 유지됩니다.

<a id="dsh-go"></a>

### Android에서 dsh-go 사용하기

- **이 휴대전화에서.** 로컬 엔진이 실행 중으로 표시될 때까지 기다리세요. [릴리스](https://github.com/wnduddld0513/dsh-purge-global/releases/latest)에서 버전이 지정된 `dsh-purge-community-*.tgz` 파일을 다운로드하세요. **채팅 → 모든 기능 → 플러그인 → 로컬 파일에서 가져오기**를 선택하고 설치를 확인한 뒤, **모든 기능 → Purge**를 여세요. 적용, 업데이트 또는 롤백 후에는 작업을 저장하고 작업이 완료될 때까지 기다린 다음 **채팅 → 로컬 엔진 → 다시 시작**을 선택하세요. Purge를 다시 열고 로드된 버전을 확인하세요.
- **SSH.** 원격 DSH Web 서비스에서 사용하는 프로필에 [Purge를 설치](#installation)하세요. 연결한 뒤 **채팅 → 모든 기능 → Web**(이전 이름: **Web으로 전환**)을 선택하고 **채팅 및 작업 공간 → 전역 패널 → Purge**를 여세요. 필요한 경우 원격 DSH 서비스를 다시 시작하세요. 각 호스트는 자체 설정을 가집니다.
- **업데이트.** **상태 → 업데이트 및 백업 → 커뮤니티 업데이트 확인**을 사용하세요. 이전 버전에서는 페이지 아래쪽에 유지보수 제어 항목이 표시됩니다. [dsh-go 2.3.3의 로컬 가져오기](https://github.com/ccch1mneyyy/dsh-Go/blob/v2.3.3/app/lib/state/plugins/plugin_install_queue.dart#L317-L336)는 두 번째 사본 설치를 거부합니다. 데이터를 보존하려면 제거를 피하세요. 업데이트 또는 롤백 중 패널이 채팅으로 돌아가면, 작업이 완료될 때까지 기다렸다가 올바른 엔진을 다시 시작한 후 버전을 확인하세요. 작업을 반복하지 마세요.

이 연동은 Purge Community에서 유지보수합니다. 테스트는 Android 15 ARM64 에뮬레이터의 [dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/releases/tag/v2.3.3), 번들된 DSH 0.3.0-rc.2, 그리고 SSH를 통한 별도의 DSH Web 0.3.0-rc.5 환경에서 수행되었습니다. 실제 휴대전화와 다른 엔진은 아직 검증되지 않았습니다.

## 명령어

`selfcheck`, `status`, `host-status`, `diagnose`, `reanchor`, `probe`, `audit`, `boost`, `preset`, `retry`, `usage` / `prune`, `backup` / `rollback`. 자세한 내용은 `purge-community --help`를 확인하세요.

## 업데이트

개발 브랜치에서는 Purge 입력창 실행 취소 버튼, 설정 및 슬래시 명령어가 지원 종료되었습니다. 레거시 HTTP 호출, 임시 저장 복원 및 기존 대화 기록은 계속 지원됩니다. 호스트나 별도 플러그인이 제공하는 실행 취소 기능을 사용하세요.

플러그인 버전은 변경되었지만 호스트 파일이 이미 최신 상태라면, 적용을 한 번 눌러 버전 기록을 갱신하세요. 대기 중인 재시작 표시는 호스트를 다시 시작할 때까지 유지됩니다. [릴리스 노트](docs/releases/1.9.12.md).

두 개의 개별 환경설정(확인 / 설치)이 있으며, 기본값은 6시간마다 확인만 수행하는 것입니다. 설치는 앱을 자동으로 재시작하지 않으며, 다시 열 시점은 여러분이 결정합니다.

## 호환성

0.2.2-rc.2에서의 과거 macOS 테스트에서는 패치 드리프트가 발견되지 않았습니다. 해당 버전의 Windows 검증 범위는 프리셋 카드와 시작 진단으로 제한되었습니다. 내장 되돌리기 버튼은 지원 종료되었습니다.

플러그인 `dsh-purge-community` 1.9.9 · 검증된 DSH Desktop 버전 [0.4.0-rc.1 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5 / 0.3.0-rc.4 / 0.3.0-rc.3 / 0.3.0-rc.2 / 0.3.0-rc.1](docs/compatibility.md) / 0.2.2-rc.3 / 0.2.2-rc.2 / 0.2.2-rc.1 / 0.2.1-rc.1 / rc.2 / rc.3 / rc.5 · Node ≥ 18.

## 문제 해결

```sh
purge-community selfcheck --json
purge-community diagnose
purge-community audit --limit 20
```

새 릴리스는 앞에 0을 붙이지 않은 0–99 범위의 패치 번호를 사용합니다. 기존 릴리스는 원래 번호를 유지합니다. [릴리스 번호 정책](docs/MAINTENANCE.md#发行版本号)을 참고하세요.

패널이 열리지 않으면 양쪽이 같은 버전을 실행 중인지 확인한 뒤 [MAINTENANCE.md](docs/MAINTENANCE.md)를 따르세요. `Resources/app`을 직접 덮어쓰지 마세요.

## 개발

`npm test`, `npm run check:docs`, `npm run check:client`, `npm run test:electron`, `npm run smoke`.

에이전트용 지침은 [AGENTS.md](AGENTS.md)에 있습니다. 두 문서의 내용이 다를 경우 AGENTS.md가 우선합니다.

**키워드**: DSH 플러그인 · 프롬프트 설정 · 상태 자체 점검 · 백업 및 롤백 · 작업 연속성

## 1.6.39

불명확했던 독립형 설치 프로그램 다운로드 실패 문제를 단계별 진단, 제한된 재시도 및 시스템 curl 폴백으로 해결했습니다. 공식 HTTPS 소스, 인증서 및 SHA256 검증은 계속 필수입니다. 다운로드가 실패해도 기존 설치는 변경되지 않습니다. 프록시 변경이나 자동 재시작은 수행하지 않습니다. [릴리스 노트](docs/releases/1.6.39.md)와 [유지보수 세부 정보](docs/maintenance-issue-52.md)를 참고하세요.

## 기여자

원본 프로젝트의 기여자 목록은 [업스트림 dsh-purge 기여자](https://github.com/kingcharleslzy-ai/dsh-purge#%E8%B4%A1%E7%8C%AE%E8%80%85)에서 확인하세요. 이 포크는 자동 기여자 프로필 갱신을 실행하지 않습니다. 서드파티 고지는 [NOTICE.md](NOTICE.md)에 있습니다.

### 다운로드 문제 해결 (#52)

독립형 설치 프로그램이 이제 실패 단계, 공식 호스트, 전송 방식, 시도 횟수 및 오류 코드를 보고합니다. 일시적인 실패 시 fetch를 1회 재시도한 뒤 시스템 curl을 사용하며, 시간과 시도 횟수는 제한됩니다. 두 경로 모두 HTTPS 소스, TLS, 크기 및 SHA256 검사를 유지합니다. 설치 프로그램을 다시 다운로드하고 먼저 dry-run을 실행하세요. 여전히 실패한다면 민감한 정보를 가린 진단 줄만 공유해 주세요. 프록시 설정이나 자동 재시작은 수행하지 않습니다. [유지보수 세부 정보](docs/maintenance-issue-52.md)를 참고하세요.

## 에이전트 프리셋 범위

Purge → 프리셋 → 허용 목록을 열고 프리셋을 선택한 뒤 저장 및 적용을 클릭하세요. Purge는 활성 DSH 레지스트리를 읽어 정확한 ID를 기억합니다. 새로 추가되거나 선택되지 않았거나 식별되지 않은 프리셋에는 Purge 세션 기능이 적용되지 않습니다. 허용 목록이 비어 있으면 어떤 프리셋도 활성화되지 않습니다. 기존 설치는 이전 범위와 주입 스위치를 유지합니다.

저장하면 기존 데스크톱 셸 수정 사항을 유지하고 검증된 공유 편집 내용을 복원합니다. 안내가 표시되면 DSH를 완전히 종료했다가 다시 여세요. 선택 항목만 변경하는 경우에는 재시작이 필요하지 않습니다. 선택된 에이전트는 세션 기능을 유지합니다. 격리할 수 없는 공유 동작은 선택되지 않은 요청의 로그 환경설정을 포함하여 DSH 기본값을 따릅니다. 중국어로 작성된 [항목별 범위 검토](docs/preset-isolation.md)를 참고하세요. 기존 대화 기록, 개인 규칙, DSH 스킬 및 다른 플러그인은 그대로 유지됩니다. 규칙 페이지에는 기본 프롬프트와 별도로 개인 규칙이 나열됩니다. 전용 실습 파일은 개인 스킬과 별도로 집계됩니다.

### 레거시 프리셋별 프롬프트 제외 (1.6.40)

현재 프로필의 기존 `dsh-purge` 항목 설정에 `excludePresets: [roleplay, minimal]`을 병합하세요. 기본값 `[]`는 기존 동작을 유지합니다. 대소문자와 앞뒤 공백을 무시하고 유효 프리셋 ID를 정확히 일치시켜 비교합니다. 모든 프롬프트 섹션, 조합 재작성 및 호스트 폴백은 동일한 세션별 결정을 사용합니다. 하위 에이전트는 자체 유효 프리셋을 사용합니다. 컨텍스트를 알 수 없는 상태에서 제외 항목이 설정된 경우 주입을 유출하지 않고 억제합니다. 명령어, UI 및 도구는 계속 등록된 상태로 유지됩니다.

이 설정은 전역 호스트 패치, 배포 설정 또는 이전 채팅 메시지를 되돌리지 않습니다. 설치는 패치를 적용하거나 DSH를 재시작하지 않습니다. 이전 호스트 폴백 호출이 세션 컨텍스트를 전달하려면 사용자가 예약한 적용 작업과 수동 재시작이 필요합니다. [설정, 마이그레이션 및 테스트 경계](docs/maintenance-issue-53.md)를 참고하세요.
