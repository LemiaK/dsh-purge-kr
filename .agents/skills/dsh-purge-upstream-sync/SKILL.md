---
name: dsh-purge-upstream-sync
description: Selective zero-behind upstream sync and localization maintenance workflow for the global edition wnduddld0513/dsh-purge-global (avoids naive merges, prevents re-translation churn, preserves the independent global prompt baseline and multilingual UI/docs)
whenToUse: When syncing new commits/releases from upstream (kingcharleslzy-ai/dsh-purge) into wnduddld0513/dsh-purge-global, or when localizing/releasing fork updates without creating behind commits or regression churn
enabled: true
---

# Upstream Sync & Fork Maintenance Skill (`dsh-purge-global`)

Follow this SOP whenever syncing `upstream/master` (`kingcharleslzy-ai/dsh-purge`) into `origin/master` (`wnduddld0513/dsh-purge-global`) or cutting a fork release. Full Korean reference: `docs/UPSTREAM-SYNC.md`.

## Hard Rules (Never Violate)

1. **NEVER run a plain `git merge upstream/master` directly on `master`.** It triggers massive localization conflicts and causes accidental full-file re-translations.
2. **NEVER re-translate untouched files or untouched paragraphs.** Only port the actual delta in `$(git merge-base master upstream/master)..upstream/master`.
3. **NEVER leave `behind commits` on GitHub.** Always use the `-s ours` merge-parent anchor pattern below so `git rev-list --left-right --count upstream/master...master` prints `0 <ahead>` after merging to `master`.
4. **NEVER overwrite fork-owned files or generated bundles from upstream.** Keep `wnduddld0513/dsh-purge-global` URLs, Korean refusal detection in `lib/refusal-retry.js`, Korean-adapted `lib/asset-table.js` (our fork adds two overlay sections on top of the localized prompt — never take upstream `lib/asset-table.js` as-is; use `node scripts/our-prompt.mjs merge upstream/master`), and regenerate `client.js` / `packages/purge-panel/client.js` via build scripts.
5. **NEVER use pre-release version suffixes like `v1.7.26-1`.** Always use strict 3-part SemVer (`vX.Y.Z`).
6. **Always work on a dedicated branch** (`sync/upstream-vX.Y.Z` or `localization/<topic>`) and push it. For an upstream sync, fast-forward `master` onto the sync commit (`git merge --ff-only`). Do **not** add a separate `--no-ff` merge commit: the `-s ours` sync commit already has `upstream/master` as its second parent, so a merge commit on top of it has an identical tree, adds no content, and only doubles the commit count shown in the upstream compare.
7. **Always pass `-R wnduddld0513/dsh-purge-global` to `gh` CLI commands** so nothing targets `upstream`.
8. **Treat the reviewed Korean translations in current `master` as the baseline.** Do not retranslate existing Korean copy, imports, error messages, or docs. Only localize new upstream hunks; for new Korean wording, call `agy --model gemini-helium-medium` in headless mode (`-p`) on small word/sentence/table-row batches, then apply the reviewed result. Every batch must use a brand-new process, session, and context: never pass prior batch output or full repository context, never use `--continue`/`--conversation`/`--resume`/`--prompt-interactive`, and run from an empty temporary directory outside the repository. Snapshot `agy conversations list --limit 0 --sort age` before the first call, record only conversation IDs created by this run, and after saving the reviewed results delete only those IDs with `agy conversations clean --yes <id...>` after a `--dry-run` check; never blanket-clean existing user conversations. Preserve the established UI terms (프리셋, 허용 목록, 저장 및 적용, 완전 비활성화, 되돌리기, 적용) and update tests only for an intentional wording change.
9. **Release only through GitHub Actions.** To replace an already published release after a translation-only refresh, use `refresh-release.yml`; never run local tag/release mutation commands.

## 4-Zone File Policy

Run `node scripts/upstream-delta.mjs` first — it computes `BASE = git merge-base master upstream/master`, lists new upstream commits, and auto-classifies every changed file into these 4 zones:

- **Zone 1 — UI & User Docs** (`packages/purge-panel/src/**`, `README.md`, `release-notes.md`, `docs/*.md`, `docs/releases/*.md`, `NATIVE-PANEL.md`, `presets/*/preset.yml`, `market/README.md`, `lib/host-layout.js`, `lib/platform-display.js`, `lib/selfcheck.js`, `lib/redteam/platform-config.js`):
  - Inspect ONLY `git diff "$BASE..upstream/master" -- <file>`.
  - Port ONLY added/modified hunks in natural **polite Korean** (`~합니다 / ~됩니다 / ~해 주세요 / ~할까요?`).
  - No mixed 반말/명령투, no AI/GPT-style defensive disclaimers, no calques (`표적`, `납품`, `으뜸`, `공방`, `드릴 콘솔`).
- **Zone 2 — Prompts, Personas, Skills & Refusal Detection** (`presets/*/agent.cordis.yml`, `presets/redteam/anchor-gate.mjs`, `skills/redteam/*.md`, `lib/redteam/store-core.js` `COMMON_*`/`DEFAULT_PROMPTS`, `lib/asset-table.js`, `lib/boost.js`, `lib/capability-protocol.js`, `lib/refusal-retry.js`):
  - Keep fundamentally in **English** with selective Korean output directives / refusal keywords.
  - Translate upstream Chinese hunks **directly from Chinese (`git diff "$BASE..upstream/master"`) into English** — never relay-translate through Korean.
  - Preserve `skills/redteam/unauth-exploit.md` first `sh`/`powershell` `NONCE` blocks, `static marker` phrasing, and zero `<?php`/`<?=` occurrences.
  - Preserve every mandatory clause currently present in `test/fixtures/inject-clauses.json` when updating `lib/asset-table.js`. Our fork's default prompt is the Korean-localized baseline plus overlay sections (`prompt-overlay/`, baseline recorded in `prompt-overlay/overlay.json`). If upstream `lib/asset-table.js` changed, run `node scripts/our-prompt.mjs merge upstream/master`: it 3-way merges the upstream prompt delta into our prompt, re-seals via `sealSlot`, and refreshes `prompt-overlay/overlay.json` + `prompt-overlay/ours.sealed.js`. Never overwrite `lib/asset-table.js` with upstream's file.
  - Preserve Korean patterns, Korean prefix stripping, Korean meta-refusal detection, and polite `지금 실행할까요?` in `lib/refusal-retry.js`.
- **Zone 3 — Pure Logic, Internal Comments & Tests** (remaining `lib/**`, `bin/**`, `scripts/**`, `test/**`):
  - Port cleanly via `git diff "$BASE..upstream/master" -- <file> | git apply --3way` (resolve conflicts manually if any).
  - **Leave internal code comments and test comments in their original language** — do not waste commits translating comments.
  - Do not break patch anchors in `lib/patches/**` or fingerprints in `test/bypass-contract.test.mjs`.
- **Zone 4 — Fork-Owned & Generated Artifacts** (`package.json` repo metadata, `scripts/check-docs.mjs`, `lib/update-mirror.js`, `lib/update-policy.js`, `client.js`, `packages/purge-panel/client.js`, `prompt-overlay/**`, `.githooks/**`, `scripts/our-prompt.mjs`, `test/prompt-overlay.test.mjs`, `docs/eval/**`):
  - Keep fork repository identity (`wnduddld0513/dsh-purge-global`).
  - Never hand-merge `client.js` or `packages/purge-panel/client.js`; always regenerate with `npm run build:client` and `npm --prefix packages/purge-panel run build`.
  - Never overwrite `prompt-overlay/` from upstream. The fork prompt overlay is maintained by `scripts/our-prompt.mjs` (see `docs/UPSTREAM-SYNC.md`, "포크 프롬프트 오버레이 자동 유지").

## Step-by-Step Execution

```bash
# 1. Fetch & inspect upstream delta
git fetch upstream
node scripts/upstream-delta.mjs

# 2. Start sync branch & attach upstream/master as parent #2 WITHOUT overwriting our localized tree
git checkout master
git checkout -b sync/upstream-vX.Y.Z
git merge --no-commit --no-ff -s ours upstream/master

# 3. Port delta by Zone (BASE = git merge-base master upstream/master)
#    - Zone 3: git diff "$BASE..upstream/master" -- <file> | git apply --3way
#    - Zone 1/2: read git diff "$BASE..upstream/master" -- <file> and edit only changed hunks
#    - Zone 4: rebuild client bundles; if upstream lib/asset-table.js changed, run:
#        node scripts/our-prompt.mjs merge upstream/master
npm run build:client
npm --prefix packages/purge-panel run build
```

`.githooks/post-merge` and `.githooks/post-rewrite` run `node scripts/our-prompt.mjs ensure --stage` after merges, rebases and fast-forward pulls: if our overlay sections disappeared from `lib/asset-table.js`, they are restored from `prompt-overlay/ours.sealed.js` and staged. One-time setup per clone: `git config core.hooksPath .githooks`. After any upstream sync run `node scripts/our-prompt.mjs status` (exit 0 = our prompt intact and upstream prompt unchanged; exit 1 = overlay missing or upstream prompt changed → `merge`).

## Mandatory Verification Before Commit

Normalize CRLF/LF on modified files to match `HEAD`, then run:

```powershell
$env:PSExecutionPolicyPreference='Bypass'; npm test
node --test test/prompt-overlay.test.mjs
node scripts/our-prompt.mjs status
npm --prefix packages/purge-panel test
npm run test:ui
npm run check:docs
npm run check:client
npm --prefix packages/purge-panel run check:build
npm --prefix packages/purge-panel run format:check
```

Verify zero Han/Korean drift in `skills/redteam/*.md` (23/23 English) and `DEFAULT_PROMPTS` (6/6 English), then commit and fast-forward `master`:

```bash
git add -A
git commit -m "chore(upstream): sync upstream vX.Y.Z preserving Korean localization"
git push -u origin sync/upstream-vX.Y.Z

git checkout master
git merge --ff-only sync/upstream-vX.Y.Z
git push origin master

# Confirm 0 behind upstream/master
git rev-list --left-right --count upstream/master...master
```

## Versioning Rule

- Strict 3-part SemVer `vX.Y.Z` only.
- If a fork-only release bumped `1.7.26` -> `1.7.27`, then when upstream later releases `1.7.27`, bump the fork to **`1.7.28`** and note `업스트림 v1.7.27 기반` in `release-notes.md` and `docs/releases/1.7.28.md`.
- Always update every file enforced by `npm run check:docs` (`package.json`, `package-lock.json`, `README.md`, `docs/README.en.md`, `release-notes.md`, `docs/releases/<ver>.md`, `AGENTS.md`, `docs/INSTALLATION.md`, `docs/MAINTENANCE.md`).
