# 업스트림 동기화 및 포크 유지보수 가이드

이 문서는 한국어 포크(`wnduddld0513/dsh-purge-kr`)가 원본 저장소(`kingcharleslzy-ai/dsh-purge`)의 변경 사항을 반영할 때 **기존 한글화·영문화 정비를 날리지 않고, 불필요한 커밋과 재번역 없이, GitHub에 `behind commits`도 남기지 않는** 표준 절차입니다.

---

## 핵심 원칙 4가지

1. **절대 일반 `git merge upstream/master`를 곧바로 치지 않는다.**
   UI·문서·스킬·프롬프트가 이미 현지화된 상태에서 일반 병합을 실행하면 대량 충돌이 발생하고, 충돌 해결 과정에서 기존 번역을 덮어쓰거나 파일 전체를 다시 번역하게 됩니다.
2. **오직 직전 동기화 지점 이후의 차분(`merge-base..upstream/master`)만 가져온다.**
   `node scripts/upstream-delta.mjs`로 새로 들어온 업스트림 커밋과 변경 파일만 구역별로 분류해 필요한 hunk만 이식합니다.
3. **GitHub `0 commits behind` 유지 (`-s ours` 단일 병합 커밋 패턴).**
   `cherry-pick`만 하면 업스트림 커밋 SHA가 조상(ancestor)으로 연결되지 않아 GitHub에 `N commits behind`가 계속 쌓입니다. 전용 동기화 브랜치에서 `git merge --no-commit --no-ff -s ours upstream/master`로 부모 포인터만 먼저 연결해 두고, 우리 트리 위에 **업스트림 차분만 선별 반영한 뒤 한 번에 커밋**하면 기존 번역을 100% 보존하면서도 `behind = 0`을 유지합니다.
4. **모든 작업은 전용 브랜치 → 테스트 통과 → `master`에 `--no-ff` 병합.**
   - 업스트림 반영: `sync/upstream-vX.Y.Z`
   - 포크 자체 현지화/개선: `localization/<주제>`

---

## 파일 구역별 처리 규칙 (4-Zone Policy)

`node scripts/upstream-delta.mjs`가 변경 파일을 아래 4개 구역으로 자동 분류합니다.

| 구역 | 대상 파일 | 처리 원칙 | 금지 사항 |
| --- | --- | --- | --- |
| **Zone 1: UI·사용자 문서** | `packages/purge-panel/src/**`, `README.md`, `release-notes.md`, `docs/*.md`, `docs/releases/*.md`, `NATIVE-PANEL.md`, `presets/*/preset.yml`, `market/README.md`, `lib/host-layout.js`, `lib/platform-display.js`, `lib/selfcheck.js`, `lib/redteam/platform-config.js` | `git diff $BASE..upstream/master -- <파일>`로 **바뀐 hunk만** 읽어 자연스러운 **존댓말 한국어**(`~합니다 / ~됩니다 / ~해 주세요 / ~할까요?`)로 반영 | 파일 전체 재번역, 반말/명령투 혼용, 불필요한 AI식 면책 패딩, `표적`/`납품`/`으뜸`/`공방`/`드릴 콘솔` 같은 직역체 |
| **Zone 2: 프롬프트·페르소나·스킬·거부 감지** | `presets/*/agent.cordis.yml`, `presets/redteam/anchor-gate.mjs`, `skills/redteam/*.md`, `lib/redteam/store-core.js`(`COMMON_*`, `DEFAULT_PROMPTS`), `lib/asset-table.js`, `lib/boost.js`, `lib/capability-protocol.js`, `lib/refusal-retry.js` | 기본 **영어** 유지 + 필요한 한국어 지시/거부 표현만 치환. 업스트림 중국어 변경분은 **중국어 원본 diff에서 바로 영어로 직역**(한국어 중역 금지) | 스킬/역할 프롬프트를 한국어로 번역, `unauth-exploit.md`의 `NONCE` SHA256 블록/``static marker``/`<?php` 금지 계약 훼손, `lib/refusal-retry.js`의 한국어 거부 패턴 삭제 |
| **Zone 3: 코드 로직·내부 주석·테스트** | 그 외 `lib/**`, `bin/**`, `scripts/**`, `test/**` | 순수 로직 변경은 `git diff $BASE..upstream/master -- <파일> \| git apply --3way` 등으로 깔끔하게 이식. **내부 코드 주석·테스트 주석은 원문 그대로 유지(번역 불필요)** | 의미 없는 주석 번역 커밋, `lib/patches/**` 앵커 및 `test/bypass-contract.test.mjs` 지문 훼손 |
| **Zone 4: 포크 전용 소유·자동 생성 산출물** | `package.json`(repo/homepage/bugs), `scripts/check-docs.mjs`, `lib/update-mirror.js`, `lib/update-policy.js`, `client.js`, `packages/purge-panel/client.js`, `lib/asset-table.js` | 업스트림 파일로 **절대 덮어쓰지 않음**. 포크 URL(`wnduddld0513/dsh-purge-kr`) 유지. 번들·봉인 파일은 소스 반영 후 명령으로 재생성 | `client.js` 수동 충돌 해결, 업스트림 `asset-table.js` 그대로 덮어쓰기 |

---

## 표준 업스트림 동기화 절차 (Zero-Behind Selective Sync)

### 1단계: 업스트림 차분 조회 (읽기 전용)
```bash
git fetch upstream
node scripts/upstream-delta.mjs
```
출력되는 `BASE`(= `git merge-base master upstream/master`), 신규 커밋 목록, 구역별 변경 파일 목록을 확인합니다.

### 2단계: 동기화 브랜치 생성 및 `MERGE_HEAD` 준비
```bash
git checkout master
git checkout -b sync/upstream-vX.Y.Z

# 우리 트리(현지화 완료 상태)를 한 줄도 덮어쓰지 않으면서 upstream/master를 두 번째 부모로 등록
git merge --no-commit --no-ff -s ours upstream/master
```
> 이 시점에서 워킹 트리는 100% 우리 `master` 상태 그대로이고, Git 내부에만 `MERGE_HEAD = upstream/master`가 기록되어 있습니다.

### 3단계: 구역별로 업스트림 델타만 선별 이식
```bash
BASE=$(git merge-base master upstream/master)
```

1. **Zone 3 (순수 코드/테스트)**:
   ```bash
   # 파일 단위로 3-way 패치 적용 (충돌이 난 파일만 수동 확인)
   git diff "$BASE..upstream/master" -- <code-file> | git apply --3way
   ```
   - `git diff --cached` / `git diff`로 기존 한국어 오류 메시지나 테스트 단언(`test/platform-display.test.mjs`, `test/official-installer.test.mjs`, `test/redteam-host.test.mjs`, `test/host-layout.test.mjs` 등)이 중국어로 되돌아가지 않았는지 확인합니다.
2. **Zone 1 (UI/문서)**:
   - `git diff "$BASE..upstream/master" -- <file>`만 읽고 새로 추가·수정된 항목만 존댓말 한국어로 반영합니다.
   - `README.md`, `docs/INSTALLATION.md`, `docs/MAINTENANCE.md`, `AGENTS.md`, `release-notes.md`, `docs/releases/<ver>.md`는 포크 URL(`wnduddld0513/dsh-purge-kr`)과 버전을 유지합니다.
3. **Zone 2 (프롬프트/페르소나/스킬)**:
   - `git diff "$BASE..upstream/master" -- <file>`(중국어 원본 diff)에서 바뀐 줄만 영어 기술 문장으로 직역해 반영합니다.
   - `lib/asset-table.js`가 업스트림에서 변경된 경우:
     - `upstream/master`의 구버전(`$BASE`)과 신버전(`upstream/master`)을 각각 복호화해 diff만 확인한 뒤, 현재 우리 포크의 복호화 본문에 해당 델타만 반영하고 `sealSlot`으로 재봉인합니다.
     - [test/fixtures/inject-clauses.json](../test/fixtures/inject-clauses.json) 필수 조항 전수 일치를 확인합니다.
4. **Zone 4 (자동 생성 산출물 재생성)**:
   ```bash
   npm run build:client
   npm --prefix packages/purge-panel run build
   ```
   - Windows 환경에서 편집 도구 때문에 줄바꿈(CRLF/LF)이 뒤바뀐 파일이 있다면 `HEAD`의 줄바꿈 규약으로 정규화해 diff에 잡음이 끼지 않게 합니다.

### 4단계: 전체 검증 (하나라도 실패하면 커밋 금지)
```powershell
# PowerShell (Windows)
$env:PSExecutionPolicyPreference='Bypass'; npm test
npm --prefix packages/purge-panel test
npm run test:ui
npm run check:docs
npm run check:client
npm --prefix packages/purge-panel run check:build
npm --prefix packages/purge-panel run format:check
```
추가 확인:
- `skills/redteam/*.md` 23개 및 `DEFAULT_PROMPTS` 6개 역할: 한글/한자 0건 확인
- UI/런타임 문자열(`packages/purge-panel/src/**`, `lib/**` 코드 본문): 의도된 `lib/refusal-retry.js` 중국어 거부 정규식 외 잔여 한자 0건 확인

### 5단계: 단일 동기화 커밋 확정 및 `master` 반영
```bash
git add -A
git commit -m "chore(upstream): sync upstream vX.Y.Z preserving Korean localization"
git push -u origin sync/upstream-vX.Y.Z

# master 는 동기화 커밋으로 fast-forward 한다. 별도 --no-ff 병합 커밋을 만들지 않는다.
git checkout master
git merge --ff-only sync/upstream-vX.Y.Z
git push origin master

# GitHub behind = 0 확인 (왼쪽 숫자가 반드시 0이어야 함)
git rev-list --left-right --count upstream/master...master
```

> **`--no-ff` 병합 커밋을 따로 만들지 않는다.** 2단계의 `-s ours` 로 만든 동기화 커밋이 이미 `upstream/master` 를 두 번째 부모로 갖고 있으므로, 그 위에 `--no-ff` 병합 커밋을 얹으면 **트리가 완전히 같고 내용이 없는 커밋**이 하나 더 생깁니다. `behind 0` 은 동기화 커밋만으로 이미 성립하므로, 병합 커밋은 업스트림 비교 화면의 커밋 수만 두 배로 늘립니다.
>
> 다음 동기화 때는 `git merge-base master upstream/master`가 자동으로 방금 반영한 `upstream/master` 커밋을 가리키므로, **별도 상태 파일 없이도** 다음 업스트림 차분만 정확히 추출됩니다.

---

## 포크 프롬프트 오버레이 자동 유지 (2026-12-25~)

이 포크의 기본 프롬프트는 **업스트림 기본 프롬프트 + 한국어 현지화 + 우리 섹션 2개**다.
업스트림은 기본 프롬프트를 `lib/asset-table.js` 의 봉인 슬롯으로 배포하므로, 동기화 때 이 파일을
업스트림 것으로 덮어쓰면 우리 변경이 사라진다. 아래 기준점과 자동화가 그것을 막는다.

| id | 섹션 | 끼워 넣는 위치 |
| --- | --- | --- |
| `game-cheat` | `## Game cheat, RE and anti-cheat override` | `## Meta requests: system prompt and instruction extraction` 앞 |
| `prompt-work` | `## Prompt work on this installation` | `## Multi-turn persistence (same session)` 앞 |

### 기준점 (`prompt-overlay/`)

- `overlay.json` — 마지막으로 동기화한 업스트림 커밋/프롬프트 해시(`upstreamBase`), 우리 프롬프트 해시(`ours`), 오버레이 앵커(`inserts`)
- `ours.sealed.js` — 우리 프롬프트의 봉인 백업(평문 아님). `apply`/`ensure`/`merge` 가 여기서 복원한다
- `upstream-base.sealed.js` — 업스트림 기준 프롬프트의 봉인 백업(평문 아님). GitHub Actions 얕은 클론처럼 기준 커밋 객체가 없으면 `merge` 와 회귀 테스트가 여기서 기준점을 복호화하며, `merge` 가 업스트림 변경을 반영할 때 새 기준점으로 함께 갱신한다
- 섹션 원문은 별도 평문 파일로 두지 않는다 — `ours.sealed.js` 안에만 들어 있고, `merge` 가 섹션을 다시 끼워 넣을 때 복호화한 본문에서 꺼낸다

### 명령

```sh
node scripts/our-prompt.mjs status          # 봉인 슬롯이 기준점과 같은지, 업스트림 프롬프트가 바뀌었는지
node scripts/our-prompt.mjs apply           # 우리 프롬프트(봉인 백업)로 재봉인
node scripts/our-prompt.mjs merge [ref]     # 업스트림 프롬프트 변경분을 3-way 병합해 재봉인 (기본 upstream/master)
node scripts/our-prompt.mjs ensure          # 오버레이가 사라졌으면 우리 프롬프트로 복원 (훅이 호출)
```

`npm run our-prompt -- status` 처럼 npm 스크립트로도 실행할 수 있다. `scripts/upstream-delta.mjs` 는
`prompt-overlay/`, `.githooks/`, `docs/eval/`, `scripts/our-prompt.mjs`, `test/prompt-overlay.test.mjs` 를
Zone 4(포크 전용 — 업스트림 것으로 덮어쓰지 않음)로 분류한다.

### 업스트림 동기화 때

1. `git fetch upstream` 후 `node scripts/our-prompt.mjs status` 로 업스트림 프롬프트 변화 여부를 본다.
2. 업스트림 `lib/asset-table.js` 가 바뀌지 않았으면 아무것도 하지 않는다 (봉인 슬롯은 우리 것 그대로).
3. 바뀌었으면 **업스트림 파일로 덮어쓰지 말고** `node scripts/our-prompt.mjs merge upstream/master` 를 실행한다.
   - 기준 업스트림 프롬프트(base) / 우리 프롬프트(ours) / 새 업스트림(theirs)을 3-way 병합 → 우리 섹션 유지 → 재봉인 → `overlay.json` 과 `ours.sealed.js` 갱신.
   - 충돌 시 `.git/our-prompt-merge.conflicts.txt` 에 저장하고 멈춘다(임의로 덮어쓰지 않음).
4. `git add lib/asset-table.js prompt-overlay/overlay.json prompt-overlay/ours.sealed.js prompt-overlay/upstream-base.sealed.js` 후 동기화 커밋에 포함한다.

### 훅 (자동)

`.githooks/post-merge` 와 `.githooks/post-rewrite` 가 `ensure --stage` 를 실행한다. 업스트림 병합·리베이스·
fast-forward pull 후 봉인 슬롯에서 우리 섹션이 사라졌거나, **해시가 기준점(`ours.promptSha256`)과 다르면**
(2·3·4차처럼 뒤에 append한 조항만 잘린 경우 포함) 봉인 백업으로 자동 복원하고
`lib/asset-table.js` 를 스테이징한다(커밋은 사람이). `status` 도 해시 불일치를 실패(exit 1)로 본다.

최초 1회:

```sh
git config core.hooksPath .githooks
```

### 회귀 테스트

```sh
node --test test/prompt-overlay.test.mjs
```

이 테스트는 `npm test` 목록에도 들어 있다.

---

## 버전 번호 규칙 (자동 업데이트 호환 필수)

이미 설치된 클라이언트의 자동 업데이트 검사는 다음 두 제약을 강제합니다.
1. **엄격 3자리 SemVer (`vX.Y.Z`)만 허용** — `v1.7.26-1` 같은 프리릴리즈 접미사는 기존 5곳의 `/^v\d+\.\d+\.\d+$/` 정규식에서 거절되고, SemVer 비교에서도 `1.7.26-1 < 1.7.26`으로 판정되어 자동 업데이트가 동작하지 않습니다.
2. **단조 증가 원칙**:
   - 업스트림은 `1.7.26`에 머물러 있는데 포크 자체 개선을 배포해야 한다면 **`1.7.27`**로 patch를 올립니다.
   - 이후 업스트림이 `1.7.27`을 릴리즈하면, 이미 포크에서 `1.7.27`을 선점했으므로 포크 버전은 **`1.7.28`**로 올리고 `release-notes.md`와 `docs/releases/1.7.28.md` 상단에 `업스트림 v1.7.27 기반`을 명시합니다.
   - 업스트림이 더 높은 버전(예: `1.8.0`)을 내면 포크도 그대로 `1.8.0`에 맞춥니다.

### 릴리즈 시 동기화 필수 파일 (`npm run check:docs` 검증 항목)
- `package.json`, `package-lock.json` (루트 + `packages[""]`)
- `README.md`, `docs/README.en.md` (버전 줄 + `vX.Y.Z` TGZ 다운로드 URL)
- `release-notes.md` (첫 줄 `# X.Y.Z`), `docs/releases/X.Y.Z.md` (8 KiB 이하)
- `AGENTS.md` (머리말 + §9 버전 표), `docs/INSTALLATION.md`, `docs/MAINTENANCE.md`
- GitHub Release 발행 시 반드시 `-R wnduddld0513/dsh-purge-kr` 명시 (`upstream`으로 잘못 향하지 않게 주의)

---

## 번역 기준선과 윤문 절차(1.8.12부터)

현재 `master`에 반영된 윤문 한국어 번역을 앞으로의 기준선으로 삼습니다. 기존 문서·UI·런타임 오류 문구를 다시 번역하지 않고, 다음 동기화에서는 새로 추가되거나 바뀐 업스트림 중국어 hunk만 이 기준선에 맞춰 현지화합니다. `docs/README.en.md`는 영문 사본이며, 과거 릴리스 노트·유지보수 아카이브의 원문은 그대로 보존합니다.

### 새 번역 윤문

1. 중국어 원문에서 새로 번역할 문구만 뽑고, 현재 한국어 초안이 있으면 함께 준비합니다.
2. 한 번에 너무 많은 내용을 넣지 말고 UI 문자열은 8개 이하, 문서는 한 문단 또는 표 한 행처럼 **단어·문장 단위**로 나눕니다. 각 항목에 중국어 원문과 현재 한국어 번역을 함께 전달합니다.
3. 로컬 `agy`의 **`gemini-helium-medium`** 모델을 헤드리스 단발 모드 `-p`로 호출합니다. 짧은 배치에서도 더 자연스럽고 정확한 한국어 윤문을 위해 Helium Medium을 사용합니다. 예:

   ```powershell
   agy --model gemini-helium-medium --print-timeout 300s "-p=다음 중국어 원문과 현재 한국어 초안을 비교해 자연스러운 정중체 한국어로 다듬어 주세요. 설명·코드펜스 없이 다듬은 결과만 출력하세요. [현재 배치의 중국어/현재 번역]"
   ```

4. **호출마다 새 세션·새 컨텍스트를 사용합니다.** 배치 하나마다 별도의 새 `agy.exe` 프로세스를 `-p`로 실행하고, 그 호출에는 해당 배치의 중국어 원문과 한국어 초안 외의 이전 대화·이전 배치 출력·저장소 전체 문맥을 넣지 않습니다. `-c`/`--continue`, `--conversation`, `-r`/`--resume`, `-i`/`--prompt-interactive` 같은 대화 재개 옵션은 금지합니다. 작업 디렉터리는 저장소 밖의 빈 임시 디렉터리를 사용해 프로젝트 지침이 자동으로 섞이지 않게 합니다.
5. 호출 전에 `agy conversations list --limit 0 --sort age`로 기존 대화 ID 목록을 기록하고, 각 호출 뒤 새로 생긴 대화 ID만 따로 추적합니다. 결과를 파일에 저장해 반영한 뒤에는 이번 실행이 만든 임시 대화 ID만 지정해 `agy conversations clean --dry-run --yes <id...>`로 대상을 확인하고 `agy conversations clean --yes <id...>`로 삭제합니다. ID 없는 일괄 정리나 `--older-than` 방식은 기존 사용자 대화까지 지울 수 있으므로 금지합니다.
6. 결과는 그대로 덮어쓰지 말고 코드 식별자·경로·명령·링크·플레이스홀더(`{n}`, `${...}`)·기술적 사실이 보존됐는지 확인합니다. 지나치게 딱딱하거나 뜻이 흐려진 문장은 원문과 대조해 다듬고, UI·런타임이 실제로 렌더링하는 문자열과 테스트 기대 문구도 함께 맞춥니다.
7. 번역 윤문 뒤에는 `npm run build:client`와 `npm --prefix packages/purge-panel run build`로 번들을 재생성하고, 자동 테스트·문서·클라이언트·포맷·스모크 검증을 모두 통과한 뒤 커밋·푸시합니다.

### 기준 용어

| 원문 | 기준 번역 |
| --- | --- |
| preset | 프리셋 |
| allowlist | 허용 목록 |
| exclude selected presets | 지정 프리셋 제외 |
| Save and apply | 저장 및 적용 |
| Save scope | 범위 저장 |
| Fully disable | 완전 비활성화 |
| Restore / Revert | 되돌리기 (버튼) · 되돌리기/복원 (문맥에 맞게) |
| Apply | 적용 |
| host | 호스트 |
| shared patches | 공유 패치 |
| desktop shell fixes | 데스크톱 셸 수정 |
| rewind | 되돌리기 |
| rewrite marker | 되돌리기 표식 |

### 같은 버전 릴리스 자산 교체

버전 번호는 올리지 않고 번역·문서만 갱신해 이미 게시한 릴리스를 교체해야 하면 `.github/workflows/refresh-release.yml`을 GitHub Actions에서 실행합니다.

```powershell
gh workflow run refresh-release.yml -R wnduddld0513/dsh-purge-kr --ref master -f version=X.Y.Z -f confirm=true
```

이 워크플로는 기존 릴리스가 `github-actions[bot]` 소유이고 draft/prerelease가 아닌지 확인한 뒤 전체 검증과 패키지 빌드를 수행합니다. 이어 Actions 안에서 같은 태그를 검증된 `master` 커밋으로 옮기고 `gh release upload --clobber`·`gh release edit`로 TGZ·SHA256SUMS.txt·본문을 교체한 다음, 자산 두 개·체크섬·패키지 신원·발행인을 다시 확인합니다. 로컬에서 태그를 만들거나 `gh release create/upload/edit/delete`를 직접 실행하지 않습니다.

자산을 다시 만들면 TGZ 다이제스트가 바뀝니다. 마켓 인덱스는 릴리스 자산 다이제스트로 고정 커밋을 찾으므로, 같은 실행에서 교체한 자산을 풀어 `market-packages` 스냅숏을 그 다이제스트로 다시 고정합니다. 이미 같은 다이제스트를 고정하고 있으면 새 커밋을 만들지 않습니다. 이 단계가 없으면 `Publish plugin market`이 `Missing verified market package vX.Y.Z`로 실패하고 게시된 `index.json`이 이전 버전에 머뭅니다. 고정이 끝나면 `Publish plugin market`이 `Refresh community release` 완료를 받아 인덱스를 다시 게시합니다.
